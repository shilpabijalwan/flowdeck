import { useState } from "react";
import "./CreateBoardModal.css";
import { useDispatch } from "react-redux";
import { createBoard } from "../../Slices/boardSlice";


// const validate = (value) => {
//     console.log(value)
//     const Error = new {}

// }

const CreateBoardModal = ({ isModalopen, setIsModalOpen }) => {
    const [value, setValue] = useState('');
    const dispatch = useDispatch()
    if (!isModalopen) return null;


    const handleClose = () => setIsModalOpen(false);

    const onSubmit = (e) => {
        e.preventDefault();
        if (!value.trim()) return
        dispatch(createBoard({
            title: value,
            boardId: crypto.randomUUID()
        }))
    };
    return (
        <div
            className="create-board-modal__overlay"
            onClick={handleClose}
            role="presentation"
        >
            <div
                className="create-board-modal"
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-labelledby="create-board-title"
            >
                <div className="create-board-modal__header">
                    <h2 id="create-board-title" className="create-board-modal__title">
                        Create board
                    </h2>
                    <button
                        type="button"
                        className="create-board-modal__close"
                        onClick={handleClose}
                        aria-label="Close"
                    >
                        <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            aria-hidden="true"
                        >
                            <path
                                d="M6 6l12 12M18 6L6 18"
                                stroke="currentColor"
                                strokeWidth="1.75"
                                strokeLinecap="round"
                            />
                        </svg>
                    </button>
                </div>
                <div className="create-board-modal__body">
                    <form className="create-board-modal__form" onSubmit={onSubmit}>
                        <div className="create-board-modal__field">
                            <label className="create-board-modal__label" htmlFor="createboard">
                                Board title
                            </label>
                            <input
                                id="createboard"
                                type="text"
                                className="create-board-modal__input"
                                name="createboard"
                                placeholder="e.g. Product roadmap"
                                value={value}
                                onChange={(e) => setValue(e.target.value)}
                            />
                        </div>
                        <button type="submit" className="create-board-modal__submit">
                            Create board
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CreateBoardModal;
