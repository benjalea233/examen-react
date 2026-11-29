import { updateProfile } from "firebase/auth";
import { deleteObject, getDownloadURL, ref, uploadBytesResumable } from "firebase/storage";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { storage } from "../firebase";

const TAMANO_MAXIMO = 2 * 1024 * 1024; // 2mb, igual que en el storage

// traduce los codigos de error de Storage a mensajes para el usuario no angloparlante
function mensajeDeErrorStorage(error) {
    switch (error.code) {
        case "storage/unauthorized":
            return "No tienes permiso para realizar esta acción.";
        case "storage/retry-limit-exceeded":
        case "storage/network-request-failed":
            return "Error de conexión. inténtelo más tarde.";
        default:
            return "Ocurrió un error inesperado. Intenta nuevamente.";
    }
}

// pagina protegida: ruta /perfil (solo con sesión abierta)
function Perfil() {
    const { usuario, cerrarSesion } = useAuth();
    const navigate = useNavigate();
    const inputRef = useRef(null);

    const [fotoUrl, setFotoUrl] = useState(usuario.photoURL); // foto guardada en la cuenta
    const [archivo, setArchivo] = useState(null); // archivo elegido aun sin subir
    const [vistaPrevia, setVistaPrevia] = useState(null);
    const [progreso, setProgreso] = useState(0);
    const [subiendo, setSubiendo] = useState(false);
    const [error, setError] = useState("");
    const [exito, setExito] = useState("");

    // vista previa del archivo elegido: se libera de la memoria al cambiar o desmontar
    useEffect(() => {
        if (!archivo) {
            setVistaPrevia(null);
            return;
        }
        const url = URL.createObjectURL(archivo);
        setVistaPrevia(url);
        return () => URL.revokeObjectURL(url);
    }, [archivo]);

    // validaciones en el cliente (las reglas de Storage vuelven a validar en el servidor)
    const manejarSeleccion = (e) => {
        setError("");
        setExito("");
        const elegido = e.target.files[0];
        if (!elegido) return;

        if (!elegido.type.startsWith("image/")) {
            setError("El archivo debe ser una imagen (JPG, PNG, WebP...).");
            setArchivo(null);
            return;
        }
        if (elegido.size > TAMANO_MAXIMO) {
            setError("La imagen no puede superar los 2 MB.");
            setArchivo(null);
            return;
        }
        setArchivo(elegido);
    };

    const subirFoto = async () => {
        if (!archivo) return;
        setError("");
        setExito("");
        setSubiendo(true);
        setProgreso(0);

        try {
            // ruta fija por usuario: perfiles/{uid}/foto (subir otra la reemplaza)
            const referencia = ref(storage, `perfiles/${usuario.uid}/foto`);
            const tarea = uploadBytesResumable(referencia, archivo, { contentType: archivo.type });

            // espera a que termine la subida actualizando el porcentaje
            await new Promise((resolve, reject) => {
                tarea.on(
                    "state_changed",
                    (instantanea) =>
                        setProgreso(Math.round((instantanea.bytesTransferred / instantanea.totalBytes) * 100)),
                    reject,
                    resolve
                );
            });

            // el parametro v evita que el navegador muestre la foto anterior desde el caché
            const url = (await getDownloadURL(referencia)) + "&v=" + Date.now();
            await updateProfile(usuario, { photoURL: url }); // la foto queda asocida a la cuenta
            setFotoUrl(url);
            setArchivo(null);
            if (inputRef.current) inputRef.current.value = "";
            setExito("Foto de perfil actualizada.");
        } catch (e) {
            console.error(e);
            setError(mensajeDeErrorStorage(e));
        } finally {
            setSubiendo(false);
        }
    };

    const eliminarFoto = async () => {
        setError("");
        setExito("");
        try {
            await deleteObject(ref(storage, `perfiles/${usuario.uid}/foto`));
        } catch (e) {
            // si el archivo ya no existe en Storage, sigue igual
            if (e.code !== "storage/object-not-found") {
                console.error(e);
                setError(mensajeDeErrorStorage(e));
                return;
            }
        }
        await updateProfile(usuario, { photoURL: null });
        setFotoUrl(null);
        setExito("Foto eliminada.");
    };

    const manejarSalida = async () => {
        await cerrarSesion();
        navigate("/");
    };

    return (
        <div className="row justify-content-center">
            <div className="col-md-8 col-lg-6">
                <h1 className="mb-4">Mi perfil</h1>

                {error && <div className="alert alert-danger">{error}</div>}
                {exito && <div className="alert alert-success">{exito}</div>}

                <div className="card shadow-sm">
                    <div className="card-body">
                        {/* foto actual, o un circulo gris si todavia no hay */}
                        <div className="text-center mb-3">
                            {vistaPrevia || fotoUrl ? (
                                <img
                                    src={vistaPrevia || fotoUrl}
                                    alt="Foto de perfil"
                                    className="rounded-circle border"
                                    style={{ width: 140, height: 140, objectFit: "cover" }}
                                />
                            ) : (
                                <div
                                    className="rounded-circle bg-secondary-subtle d-inline-flex align-items-center justify-content-center text-muted"
                                    style={{ width: 140, height: 140 }}
                                >
                                    Sin foto
                                </div>
                            )}
                            {vistaPrevia && <div className="small text-muted mt-1">Vista previa (aún no subida)</div>}
                        </div>

                        <div className="mb-3">
                            <label htmlFor="foto" className="form-label">Foto de perfil (imagen, máx. 2 MB)</label>
                            <input
                                id="foto"
                                ref={inputRef}
                                type="file"
                                accept="image/*"
                                className="form-control"
                                onChange={manejarSeleccion}
                                disabled={subiendo}
                            />
                        </div>

                        {/* barra de progreso mientras se sube */}
                        {subiendo && (
                            <div className="progress mb-3" role="progressbar" aria-valuenow={progreso}>
                                <div className="progress-bar" style={{ width: `${progreso}%` }}>
                                    {progreso}%
                                </div>
                            </div>
                        )}

                        <div className="d-flex gap-2 mb-4">
                            <button className="btn btn-primary" onClick={subirFoto} disabled={!archivo || subiendo}>
                                {subiendo ? "Subiendo..." : "Subir foto"}
                            </button>
                            {fotoUrl && (
                                <button className="btn btn-outline-danger" onClick={eliminarFoto} disabled={subiendo}>
                                    Eliminar foto
                                </button>
                            )}
                        </div>

                        <hr />

                        <p className="mb-1 text-muted">Correo</p>
                        <p className="fw-bold">{usuario.email}</p>

                        <p className="mb-1 text-muted">Cuenta creada</p>
                        <p>{new Date(usuario.metadata.creationTime).toLocaleDateString("es-CL")}</p>

                        <button className="btn btn-outline-danger" onClick={manejarSalida}>
                            Cerrar sesión
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Perfil;
