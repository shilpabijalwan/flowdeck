import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router";
import { createList } from "../../Slices/boardSlice";
import "./BoardsDashboard.css";

const BoardsDashboard = ({ board }) => {
  const { boardId } = useParams();
  const [addListvalue, setAddListvalue] = useState("");
  const [isListInputOpens, setISListInputOpens] = useState(false);
  const dispatch = useDispatch();
  const { allList } = useSelector((state) => state.boardSlice);
  const [openCardInput, setCardInput] = useState([])

  useEffect(() => {
    localStorage.setItem("allList", JSON.stringify(allList));
  }, [allList]);

  if (!board) {
    return (
      <p className="board-dashboard__empty">
        No boards yet. Create one to get started.
      </p>
    );
  }

  const handleAddList = () => {
    dispatch(
      createList({
        listId: crypto.randomUUID(),
        boardId: boardId,
        listTile: addListvalue,
      }),
    );
    setAddListvalue('')
  };

  const handleAddCard = (ele) => {
    console.log(boardLists)
    setCardInput((prev) => [...prev, ele.listId])

  }
  const handleAddBtn = () => { }

  const boardLists = allList.filter((list) => list.boardId === boardId);

  return (
    <div className="board-dashboard">
      <header className="board-dashboard__header">
        <div className="board-dashboard__header-main">
          <div className="board-dashboard__title-wrap">
            <span className="board-dashboard__title-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <rect
                  x="3"
                  y="3"
                  width="7"
                  height="18"
                  rx="1.5"
                  fill="currentColor"
                />
                <rect
                  x="14"
                  y="3"
                  width="7"
                  height="10"
                  rx="1.5"
                  fill="currentColor"
                  opacity="0.75"
                />
              </svg>
            </span>
            <h1 className="board-dashboard__title">{board.title}</h1>
          </div>
          <p className="board-dashboard__meta">
            {boardLists.length} {boardLists.length === 1 ? "list" : "lists"}
          </p>
        </div>

        <div className="board-dashboard__header-actions">
          <button
            type="button"
            className="board-dashboard__icon-btn"
            aria-label="Star board"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 3.5l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 15.8l-4.8 2.6.9-5.4-3.9-3.8 5.4-.8L12 3.5z"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            type="button"
            className="board-dashboard__icon-btn"
            aria-label="Board options"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="6" cy="12" r="1.5" fill="currentColor" />
              <circle cx="12" cy="12" r="1.5" fill="currentColor" />
              <circle cx="18" cy="12" r="1.5" fill="currentColor" />
            </svg>
          </button>
        </div>
      </header>

      <div className="board-dashboard__columns">
        {boardLists.length > 0 &&
          boardLists?.map((ele) => (
            <article key={ele.listId} className="board-column">
              <div className="board-column__header">
                <h2 className="board-column__title">{ele.listTile}</h2>
              </div>
              <div className="board-column__body">
                {openCardInput.includes(ele.listId) ? (
                  <div className="board-add-card__form">
                    <input
                      type="text"
                      className="board-add-card__input"
                      placeholder="Enter card title..."
                    />
                    <div className="board-add-card__actions">
                      <button
                        type="button"
                        className="board-add-card__submit"
                        onClick={handleAddBtn}
                      >
                        Add card
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="board-add-card__trigger"
                    onClick={() => handleAddCard(ele)}
                  >
                    + Add a card
                  </button>
                )}
              </div>
            </article>
          ))}

        <div className="board-add-list">
          {!isListInputOpens ? (
            <button
              type="button"
              className="board-add-list__trigger"
              onClick={() => setISListInputOpens(true)}
            >
              + Add a list
            </button>
          ) : (
            <div className="board-add-list__form">
              <input
                type="text"
                className="board-add-list__input"
                placeholder="Enter list title..."
                onChange={(e) => setAddListvalue(e.target.value)}
                value={addListvalue}
              />
              <div className="board-add-list__actions">
                <button
                  type="button"
                  className="board-add-list__submit"
                  onClick={handleAddList}
                >
                  Add list
                </button>
                <button
                  type="button"
                  className="board-add-list__cancel"
                  onClick={() => setISListInputOpens(false)}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BoardsDashboard;
