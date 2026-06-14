import { Navigate } from "react-router";
import { useSelector } from "react-redux";
import BoardsDashboard from "./BoardsDashboard";
import { useEffect } from "react";

const DefaultBoardRedirect = () => {
  const { boards } = useSelector((state) => state.boardSlice);

  useEffect(() => {
    JSON.stringify(localStorage.setItem('boards',boards))
  }, [boards]);

  if (boards.length > 0) {
    return (
      <Navigate
        to={`/boards/${boards[0].boardId}/${boards[0].title}`}
        replace
      />
    );
  }

  return <BoardsDashboard />;
};

export default DefaultBoardRedirect;
