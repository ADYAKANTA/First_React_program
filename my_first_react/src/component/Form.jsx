import { useState } from "react";
function Form() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        age: "",
        hobby:""
    })
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        })
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
    }
    return (
        <>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Enter your name" name="name" value={formData.name} onChange={handleChange} /><br />
                <input type="email" placeholder="Enter your email" name="email" value={formData.email} onChange={handleChange} /><br />
                <input type="text" placeholder="Enter your age" name="age" value={formData.age} onChange={handleChange} />
                <br />
                <input type="text" placeholder="Enter your hobby" name="hobby" value={formData.hobby} onChange={handleChange} /><br />
                <input type="submit" value="Submit" />
            </form>
        </>
    )
}
export default Form;