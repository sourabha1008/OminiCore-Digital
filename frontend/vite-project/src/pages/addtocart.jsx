import { useEffect } from "react";
import { useState } from "react";
import { useDropzone } from "react-dropzone";
import { useNavigate } from "react-router-dom";

function Addtocart() {
    let navigate = useNavigate();
    let [image, setimg] = useState([]);
    let [error, seterror] = useState("");
    let [data, setdata] = useState({ category: '', productname: '', brand: '' ,price: '', content: '',discount:'',});
    useEffect(() => {
        let token = localStorage.getItem("token")
        let role = localStorage.getItem('role')
        if (!role || !token) {
            navigate('/REG')
        }


    }, [])
    let adddata = (e) => {
        let { value, name } = e.target
        setdata(pre => ({ ...pre, [name]: value }))
    }

    let datasubmit = async () => {
        const formData = new FormData();
        image.forEach((img) => {
            formData.append("imges", img.file);
        });
        formData.append("category", data.category);
        formData.append("productname", data.productname);
        formData.append("brand", data.brand);
        formData.append("price", data.price);
        formData.append("content", data.content);
         formData.append("discount", data.discount);
        let token = localStorage.getItem('token')
        const response = await fetch("http://localhost:4000/AddToCart", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            },
            body: formData,
        })

        let result = await response.json();
        if (response.status == 400) {
            alert(result.message)
        }
        if (response.status == 200) {
            alert(result.message)
        }




    }
    let onDrop = (files) => {

        if (image.length + files.length > 5) {
            seterror("Only 5 img at a time");
            return; // you forgot to stop execution
        }

        seterror("");

        let urlfile = files.map(file => ({
            file,
            preview: URL.createObjectURL(file)
        }));

        setimg((pre) => [...pre, ...urlfile]);
    };
    let remove = (index) => {
        setimg(pre => pre.filter((__, i) => i !== index))
    }

    const { getRootProps, getInputProps, } = useDropzone({
        onDrop,
        accept: { "image/*": [] },
        multiple: true,
    });

    return (
        <div
            style={{
                minHeight: "100vh",
                background: "linear-gradient(to bottom right, #f9fafb, #e5e7eb)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "40px 16px",
            }}
        >
            <div
                style={{
                    width: "100%",
                    maxWidth: "900px",
                    background: "rgba(255,255,255,0.7)",
                    backdropFilter: "blur(20px)",
                    borderRadius: "28px",
                    boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
                    border: "1px solid rgba(255,255,255,0.4)",
                    padding: "40px",
                }}
            >
                {/* Header */}
                <div style={{ textAlign: "center", marginBottom: "40px" }}>
                    <h2
                        style={{
                            fontSize: "36px",
                            fontWeight: "700",
                            color: "#1f2937",
                            letterSpacing: "-0.5px",
                        }}
                    >
                        Add New Product
                    </h2>
                    <p style={{ color: "#6b7280", marginTop: "8px" }}>
                        Fill in the product details below
                    </p>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
                    {/* Category */}
                    <div>
                        <label
                            style={{
                                display: "block",
                                fontWeight: "600",
                                color: "#374151",
                                marginBottom: "8px",
                            }}
                        >
                            Category
                        </label>
                        <select
                            onChange={adddata}
                            name="category"
                            style={{
                                width: "100%",
                                background: "rgba(255,255,255,0.9)",
                                border: "1px solid #d1d5db",
                                borderRadius: "16px",
                                padding: "12px 16px",
                                fontSize: "16px",
                                outline: "none",
                            }}
                        >
                            <option value="">Select</option>
                            <option value="mobile">mobile</option>
                            <option value="MobileAds ">MobileAds</option>
                             <option value="newlunches ">newlunches</option>
                            <option value="laptop ">laptop</option>
                            <option value="Adslap">laptopAds</option>
                              <option value="Airbudes">Airbudes</option>
                               <option value="Watches">Watches</option>
                               <option value="TV">TV</option>
                        </select>
                    </div>

                    {/* Grid Inputs */}
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: "24px",
                        }}
                    >
                        {/* Name */}
                        <div>
                            <label
                                style={{
                                    display: "block",
                                    fontWeight: "600",
                                    color: "#374151",
                                    marginBottom: "8px",
                                }}
                            >
                                ProductName
                            </label>
                            <input
                                onChange={adddata}
                                name="productname"
                                type="text"
                                placeholder="Enter name"
                                style={{
                                    width: "100%",
                                    background: "rgba(255,255,255,0.9)",
                                    border: "1px solid #d1d5db",
                                    borderRadius: "16px",
                                    padding: "12px 16px",
                                    fontSize: "16px",
                                    outline: "none",
                                }}
                            />
                        </div>

                        {/* Brand */}
                        <div>
                            <label
                                style={{
                                    display: "block",
                                    fontWeight: "600",
                                    color: "#374151",
                                    marginBottom: "8px",
                                }}
                            >
                                Brand
                            </label>
                            <input
                                onChange={adddata}
                                name="brand"
                                type="text"
                                placeholder="Enter brand"
                                style={{
                                    width: "100%",
                                    background: "rgba(255,255,255,0.9)",
                                    border: "1px solid #d1d5db",
                                    borderRadius: "16px",
                                    padding: "12px 16px",
                                    fontSize: "16px",
                                    outline: "none",
                                }}
                            />
                        </div>

                          <div>
                            <label
                                style={{
                                    display: "block",
                                    fontWeight: "600",
                                    color: "#374151",
                                    marginBottom: "8px",
                                }}
                            >
                               Discount
                            </label>
                            <input
                                onChange={adddata}
                                name="discount"
                                type="text"
                                placeholder="Enter discount"
                                style={{
                                    width: "100%",
                                    background: "rgba(255,255,255,0.9)",
                                    border: "1px solid #d1d5db",
                                    borderRadius: "16px",
                                    padding: "12px 16px",
                                    fontSize: "16px",
                                    outline: "none",
                                }}
                            />
                        </div>

                        {/* Price */}
                        <div>
                            <label
                                style={{
                                    display: "block",
                                    fontWeight: "600",
                                    color: "#374151",
                                    marginBottom: "8px",
                                }}
                            >
                                Price
                            </label>
                            <input
                                name="price"
                                onChange={adddata}
                                type="number"
                                placeholder="Enter price"
                                style={{
                                    width: "100%",
                                    background: "rgba(255,255,255,0.9)",
                                    border: "1px solid #d1d5db",
                                    borderRadius: "16px",
                                    padding: "12px 16px",
                                    fontSize: "16px",
                                    outline: "none",
                                }}
                            />
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <label
                            style={{
                                display: "block",
                                fontWeight: "600",
                                color: "#374151",
                                marginBottom: "8px",
                            }}
                        >
                            content
                        </label>
                        <textarea
                            rows={4}
                            placeholder="Write a short description..."
                            onChange={adddata}
                            name="content"

                            style={{
                                width: "100%",
                                background: "rgba(255,255,255,0.9)",
                                border: "1px solid #d1d5db",
                                borderRadius: "16px",
                                padding: "12px 16px",
                                fontSize: "16px",
                                outline: "none",
                                resize: "none",
                            }}
                        ></textarea>
                    </div>

                    {/* Upload Section */}
                    <div>
                        <label
                            style={{
                                display: "block",
                                fontWeight: "600",
                                color: "#374151",
                                marginBottom: "12px",
                            }}
                        >
                            Product Images
                        </label>

                        {/* Upload Box */}
                        <div style={{ height: '200px', width: '100%', border: "2px dashed #ccc" }} {...getRootProps()}>
                            <input {...getInputProps()} />

                            {
                                <> ? <p>Drop the files here ...</p>
                                    : <p>Drag 'n' drop some files here, or click to select files</p></>
                            }

                        </div>

                        {/* Preview */}
                        {/* Preview */}
                        <div style={{
                            width: "100%",
                            display: "flex",
                            gap: "20px",
                            flexWrap: "wrap"
                        }}>
                            {image.map((i, index) => (
                                <div
                                    key={index}
                                    style={{
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "center",
                                        gap: "10px"
                                    }}
                                >
                                    <img
                                        style={{
                                            width: "200px",
                                            height: "200px",
                                            borderRadius: "12px",
                                            objectFit: "cover",
                                            boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                                        }}
                                        src={i.preview}
                                        alt="preview"
                                    />

                                    <button
                                        onClick={() => remove(index)}
                                        style={{
                                            width: "80px",
                                            height: "40px",
                                            borderRadius: "20px",
                                            border: "none",
                                            background: "#ef4444",
                                            color: "white",
                                            cursor: "pointer",
                                            fontWeight: "600"
                                        }}
                                    >
                                        Remove
                                    </button>
                                </div>
                            ))}
                        </div>






                        <p style={{ color: "red", marginTop: "10px" }}>{error}</p>
                    </div>

                    {/* Submit Button */}
                    <button
                        onClick={datasubmit}
                        style={{
                            width: "100%",
                            background: "rgb(51, 191, 84)",
                            color: "#fff",
                            fontWeight: "700",
                            padding: "16px",
                            borderRadius: "16px",
                            fontSize: "18px",
                            border: "none",
                            cursor: "pointer",
                            boxShadow: "0 6px 20px",
                        }}
                    >
                        Add Product
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Addtocart;
