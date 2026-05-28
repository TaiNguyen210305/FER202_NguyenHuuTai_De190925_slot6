import { Modal, Button } from "react-bootstrap";

function MyModal({
    show,
    handleClose,
    handleSuccess
}) {

    return (

        <Modal
            show={show}
            onHide={handleClose}
            centered
        >

            <Modal.Header closeButton>

                <Modal.Title>
                    Registration Success
                </Modal.Title>

            </Modal.Header>

            <Modal.Body>

                <h5>
                    Register successfully!
                </h5>

                <p>
                    Welcome to React Blog App.
                </p>

            </Modal.Body>

            <Modal.Footer>

                <Button
                    variant="secondary"
                    onClick={handleClose}
                >
                    Close
                </Button>

                <Button
                    variant="primary"
                    onClick={handleSuccess}
                >
                    Go To Blog
                </Button>

            </Modal.Footer>

        </Modal>
    );
}

export default MyModal;