import { useState } from 'react';

import { useNavigate } from 'react-router-dom';

import {
    Container,
    Card,
    Form,
    Button
} from 'react-bootstrap';

import MyModal from './MyModal';

function RegistrationForm() {

    const navigate = useNavigate();

    const [showModal, setShowModal] = useState(false);

    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const [errors, setErrors] = useState({});

    // Handle Input
    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    // Validate Form
    const validateForm = () => {

        let newErrors = {};

        // Username
        if (!formData.username.trim()) {

            newErrors.username =
                'Username is required';
        }

        // Email
        if (!formData.email.trim()) {

            newErrors.email =
                'Email is required';

        } else {

            const emailRegex =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailRegex.test(formData.email)) {

                newErrors.email =
                    'Invalid email format';
            }
        }

        // Password
        if (!formData.password) {

            newErrors.password =
                'Password is required';

        } else {

            const passwordRegex =
                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/;

            if (
                !passwordRegex.test(formData.password)
            ) {

                newErrors.password =
                    'Password must contain uppercase, lowercase, number, special character and minimum 6 characters';
            }
        }

        // Confirm Password
        if (!formData.confirmPassword) {

            newErrors.confirmPassword =
                'Confirm password is required';

        } else if (
            formData.confirmPassword !== formData.password
        ) {

            newErrors.confirmPassword =
                'Confirm password does not match';
        }

        return newErrors;
    };

    // Submit
    const handleSubmit = (e) => {

        e.preventDefault();

        const validationErrors =
            validateForm();

        if (
            Object.keys(validationErrors).length > 0
        ) {

            setErrors(validationErrors);

        } else {

            setErrors({});

            setShowModal(true);
        }
    };

    // Cancel
    const handleCancel = () => {

        setFormData({
            username: '',
            email: '',
            password: '',
            confirmPassword: ''
        });

        setErrors({});
    };

    // Close Modal
    const handleClose = () => {

        setShowModal(false);
    };

    // Go To Blog
    const handleSuccess = () => {

        setShowModal(false);

        navigate('/home');
    };

    return (

        <Container
            className="py-5"
            style={{ maxWidth: 500 }}
        >

            <Card className="shadow">

                <Card.Body>

                    <h2 className="text-center mb-4">
                        Registration Form
                    </h2>

                    <Form onSubmit={handleSubmit}>

                        {/* Username */}
                        <Form.Group className="mb-3">

                            <Form.Label>
                                Username
                            </Form.Label>

                            <Form.Control
                                type="text"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                isInvalid={!!errors.username}
                                placeholder="Enter username"
                            />

                            <Form.Control.Feedback type="invalid">
                                {errors.username}
                            </Form.Control.Feedback>

                        </Form.Group>

                        {/* Email */}
                        <Form.Group className="mb-3">

                            <Form.Label>
                                Email
                            </Form.Label>

                            <Form.Control
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                isInvalid={!!errors.email}
                                placeholder="Enter email"
                            />

                            <Form.Control.Feedback type="invalid">
                                {errors.email}
                            </Form.Control.Feedback>

                        </Form.Group>

                        {/* Password */}
                        <Form.Group className="mb-3">

                            <Form.Label>
                                Password
                            </Form.Label>

                            <Form.Control
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                isInvalid={!!errors.password}
                                placeholder="Enter password"
                            />

                            <Form.Control.Feedback type="invalid">
                                {errors.password}
                            </Form.Control.Feedback>

                        </Form.Group>

                        {/* Confirm Password */}
                        <Form.Group className="mb-4">

                            <Form.Label>
                                Confirm Password
                            </Form.Label>

                            <Form.Control
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                isInvalid={!!errors.confirmPassword}
                                placeholder="Confirm password"
                            />

                            <Form.Control.Feedback type="invalid">
                                {errors.confirmPassword}
                            </Form.Control.Feedback>

                        </Form.Group>

                        {/* Buttons */}
                        <div className="d-flex gap-2">

                            <Button
                                type="submit"
                                variant="primary"
                            >
                                Register
                            </Button>

                            <Button
                                type="button"
                                variant="secondary"
                                onClick={handleCancel}
                            >
                                Cancel
                            </Button>

                        </div>

                    </Form>

                </Card.Body>

            </Card>

            {/* Modal */}
            <MyModal
                show={showModal}
                handleClose={handleClose}
                handleSuccess={handleSuccess}
            />

        </Container>
    );
}

export default RegistrationForm;