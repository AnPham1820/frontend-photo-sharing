import { useState } from "react";
import fetchModel from "../../lib/fetchModelData";
import { useNavigate } from "react-router-dom";

export default function UploadPhoto({ open, setOpen, userAdmin }) {
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPhoto(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleUpload = async () => {
    if (!photo) return;
    try {
      const formData = new FormData();

      formData.append("photo", photo);
      formData.append("user_id", userAdmin._id);
      const response = await fetchModel.post("/api/photo/new", formData);
      alert(response.data.message);
      setOpen(false);
      setPhoto(null);
      setPreview("");
      navigate(`/photos/${userAdmin._id}`);
      window.location.reload();
    } catch (error) {
      console.error(error);
    }
  };

  if (!open) return null;

  return (
    <>
      <div
        className="overlay"
        style={{
          position: "fixed",
          top: "0",
          left: "0",
          width: "100%",
          height: "100%",
          background: "rgba(0,0,0,0.45)",
          display: "flex",

          justifyContent: "center",
          alignItems: "center",

          zIndex: "999",
        }}
      >
        <div
          style={{
            width: "720px",
            background: "white",
            borderRadius: "6px",
            padding: "25px",
            boxShadow: "0 8px 30px rgba(0,0,0,0.25)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <h2>Upload Photo</h2>
            <button
              onClick={() => setOpen(false)}
              style={{
                border: "none",
                background: "none",
                fontSize: "34px",
                cursor: "pointer",
                color: "#666",
              }}
            >
              x
            </button>
          </div>

          <label
            style={{
              marginTop: "25px",
              height: "320px",
              border: "2px dashed #d0d0d0",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              cursor: "pointer",
              overflow: "hidden",
            }}
          >
            <input type="file" hidden onChange={handleChange} />

            {preview ? (
              <img
                src={preview}
                alt=""
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "scale-down",
                }}
              />
            ) : (
              <div
                style={{
                  textAlign: "center",
                  color: "gray",
                }}
              >
                <div style={{ fontSize: "30px" }}>Click to select photo</div>
              </div>
            )}
          </label>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginTop: "20px",
            }}
          >
            <button
              onClick={handleUpload}
              disabled={!photo}
              style={{
                padding: "12px 20px",
                border: "none",
                background: "#1976d2",
                color: "white",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              UPLOAD
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
