import React from 'react'

function MyForm() {
    const [formData, setFormData] = React.useState({
        name: '',
        email: '',
        age: '',
        phone: '',
        gender: ''
    });
    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData({
            ...formData,
            [name]: value
        });
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        console.log( formData);
    }
    
  return (
    <>
    <form onSubmit={handleSubmit}>
<input type="text" name="name" placeholder="Enter Yours Name" value={formData.name} onChange={handleChange} />
  <input type="email" name="email" placeholder="Enter Yours Email" value={formData.email} onChange={handleChange} />
    <input type="number" name="age" placeholder="Enter Yours Age" value={formData.age} onChange={handleChange} />
    <input type="text" name="phone" placeholder="Enter Yours Phone Number" value={formData.phone} onChange={handleChange} />
    <select name="gender" onChange={handleChange}>
        <option hidden>Choose Yours Gender</option>
        <option value={"male"}>Male</option>
        <option value={"female"}>Female</option>

    </select>
    <br />
<input type="submit" name="btn" value={"Register"}/>
    </form>


    </>
  )
}

export default MyForm