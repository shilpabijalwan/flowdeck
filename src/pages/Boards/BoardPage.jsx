import { useParams } from 'react-router'
import { useSelector } from 'react-redux'
import PageNotFound from '../NotFoundPAge/PageNotFound'
import BoardsDashboard from './BoardsDashboard'
import { useEffect } from 'react'

const BoardPage = () => {
  const { boardId } = useParams()
  const { boards } = useSelector((state) => state.boardSlice)
  const board = boards.find((item) => item.boardId === boardId)
  
  useEffect(()=>{
     localStorage.setItem('boards', JSON.stringify(boards))

  },[boards])

  if (!board) {
    return  <p>Create a board</p>
  }

  return <BoardsDashboard board={board} />
}

export default BoardPage
