import React, {useState}from "react";
import {Form, Button, Container,Row,Col} from 'react-bootstrap'


function SignupScreen(){

    const [formValues,setFormValues] = useState({
        firstname:"",
        lastname:"",
        email:"",
        password:"",
        confirmpassword:"",
        phoneNumber:"",
        gender:"",
        userType:"",
        termsAccepted:false,
    })

    const [formErrors,setFormErrors] = useState({
        firstname:"",
        lastname:"",
        email:"",
        password:"",
        confirmpassword:"",
        phoneNumber:"",
        gender:"",
        userType:"",
        termsAccepted:false,
    })

    const handleChange=(e)=>{
        
        const {name,value,type,checked}=e.target;
        const newValue=type==="checkbox"?checked : value;

        
            setFormValues({
                ...formValues,         //spread operator
                [name]:newValue
            })

            validateField(name,newValue)
      
    }

    const isFormValid=()=>{
        return Object.values(formErrors).every((error)=>error===null) && 
               Object.values(formValues).every((value)=>value!=="" && value!==false)
    }

    const getValidationClass = (name)=>{
        if(formValues[name]==="") return "";
        return formErrors[name]?"is-invalid" : "is-valid"
    }

    const validateField = (name,value)=>{
        let errorMessage=null;
        switch(name){
            case "firstname":
            case "lastname":
                if(!value){
                    errorMessage="This field is required..."
                }
                break;

                case "email":
                    const emailRegex= /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if(!emailRegex.test(value)){
                        errorMessage="Invalid email format..."
                    }
                    break;

                    case "password":
                        if(value.length<6){
                            errorMessage="Password must be at least 6 character";
                        }
                        break;

                    case "confirmpassword":
                        if(value!==formValues.password){
                            errorMessage="Password didn't match...";
                        }
                        break;

                    case "phoneNumber":
                        if(!value || value.length<10){
                            errorMessage="Phone number must be atleast 10 digits..."
                        }
                        break;

                     case "gender":
                        if(!value){
                            errorMessage="Please select gender..."
                        }
                        break;

                    case "userType":
                        if(!value){
                            errorMessage="Please select User Type..."
                        }
                        break;

                    case "termsAccepted":
                        if(!value){
                            errorMessage="You must accept out terms and conditions..."
                        }
                        break;

                    default:
                        break;


        }

        setFormErrors({
            ...formErrors,
            [name]:errorMessage
        })
    }





    return(
        <>
        
        <Container>
        <Row>
            <Col md="3"></Col>
            <Col md="6">
            <Form>
                <br />
                <h1 className="text-center ">Signup Here</h1>
                <Form.Group controlId="firstname">
                    <Form.Label>First Name</Form.Label>
                    <Form.Control type="text" name="firstname" value={formValues.firstname} onChange={handleChange} className={getValidationClass("firstname")} isInvalid={!!formErrors.firstname} placeholder="Enter your first name"></Form.Control>
                    <Form.Control.Feedback type="invalid">{formErrors.firstname}</Form.Control.Feedback>
                </Form.Group>

                <Form.Group controlId="lastname" className="mt-3">
                    <Form.Label>Last Name</Form.Label>
                    <Form.Control type="text" name="lastname" value={formValues.lastname} onChange={handleChange} className={getValidationClass("lastname")} isInvalid={!!formErrors.lastname} placeholder="Enter your last name"></Form.Control>
                    <Form.Control.Feedback type="invalid">{formErrors.lastname}</Form.Control.Feedback>
                </Form.Group>

                   <Form.Group controlId="email" className="mt-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control type="email" name="email" value={formValues.email} onChange={handleChange} className={getValidationClass("email")} isInvalid={!!formErrors.email} placeholder="Enter your last name"></Form.Control>
                    <Form.Control.Feedback type="invalid">{formErrors.email}</Form.Control.Feedback>
                </Form.Group>

                   <Form.Group controlId="pass1" className="mt-3">
                    <Form.Label>Password</Form.Label>
                    <Form.Control type="password" name="password" value={formValues.password} onChange={handleChange} className={getValidationClass("password")} isInvalid={!!formErrors.password}  placeholder="Enter your password"></Form.Control>
                    <Form.Control.Feedback type="invalid">{formErrors.password}</Form.Control.Feedback>
                </Form.Group>

                 <Form.Group controlId="pass1" className="mt-3">
                    <Form.Label>Confirm Password</Form.Label>
                    <Form.Control type="password" name="confirmpassword" value={formValues.confirmpassword} onChange={handleChange} className={getValidationClass("confirmpassword")} isInvalid={!!formErrors.confirmpassword} placeholder="Enter your password"></Form.Control>
                    <Form.Control.Feedback type="invalid">{formErrors.confirmpassword}</Form.Control.Feedback>
                </Form.Group>

                 <Form.Group controlId="pass1" className="mt-3">
                    <Form.Label>Phone Number</Form.Label>
                    <Form.Control type="number" name="phoneNumber" value={formValues.phoneNumber} onChange={handleChange} className={getValidationClass("phoneNumber")} isInvalid={!!formErrors.phoneNumber} placeholder="Enter your Phone number"></Form.Control>
                    <Form.Control.Feedback type="invalid">{formErrors.phoneNumber}</Form.Control.Feedback>
                </Form.Group>

            <br />
                <Form.Select  aria-label='selectgender'
                
                name="gender" value={formValues.gender} onChange={handleChange} className={getValidationClass("gender")} isInvalid={!!formErrors.gender}>
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                </Form.Select>
                <Form.Control.Feedback type="invalid">{formErrors.gender}</Form.Control.Feedback>


               
                    <div key={`inline-radio`} className="mt-3">
                    <Form.Check
                    inline
                    label='Student'
                    type="radio"
                    name="userType"
                    value="student"
                    checked={formValues.userType==="student"}
                    onChange={handleChange}
                    id={`inline-radio-1`}
                    className={getValidationClass("userType")}
                    isInvalid={!!formErrors.userType}
                    />

                    <Form.Check
                    inline
                    label='Professional'
                    name="userType"
                    value="professional"
                    checked={formValues.userType==="professional"}
                    onChange={handleChange}
                    type="radio"
                    id={`inline-radio-2`}
                    className={getValidationClass("userType")}
                    isInvalid={!!formErrors.userType}
                    />

                    <Form.Control.Feedback type="invalid">{formErrors.userType}</Form.Control.Feedback>

                    
                </div>
      
                <Form.Group className="mt-3">
                    <Form.Check 
                    required
                    label="Agree to terms and conditions"
                    feedback ="You must agree before submitting."
                    name="termsAccepted"
                    value={formValues.termsAccepted} 
                    checked={formValues.termsAccepted}
                    onChange={handleChange}
                    className={getValidationClass("termsAccepted")}
                    isInvalid={!!formErrors.termsAccepted}
                    />
                    <Form.Control.Feedback type="invalid">{formErrors.termsAccepted}</Form.Control.Feedback>
                </Form.Group>

                {/* <div className="form-group" for="name"></div> */}

                <Button className="mt-3" variant="success" disabled={!isFormValid()}>Register</Button>

            </Form>
            
            
            
            
            </Col>
            <Col md="3"></Col>
        </Row>



        </Container>


        </>
    )
}


export default SignupScreen