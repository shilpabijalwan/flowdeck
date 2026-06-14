import { useCallback, useEffect, useState } from 'react'
import { Outlet } from 'react-router'
import CreateBoardModal from '../pages/components/CreateBoardModal'
import Header from './Header'
import Sidebar from './Sidebar'
import './Layout.css'

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 768px)')

    const handleChange = (event) => {
      setIsMobile(event.matches)
      if (!event.matches) {
        setSidebarOpen(false)
      }
    }

    handleChange(mediaQuery)
    mediaQuery.addEventListener('change', handleChange)

    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  const toggleSidebar = useCallback(() => {
    setSidebarOpen((prev) => !prev)
  }, [])

  const closeSidebar = useCallback(() => {
    setSidebarOpen(false)
  }, [])

  const showSidebar = !isMobile || sidebarOpen

  return (
    <div className="layout">
      {isMobile && sidebarOpen && (
        <button
          type="button"
          className="layout__backdrop layout__backdrop--visible"
          onClick={closeSidebar}
          aria-label="Close sidebar"
        />
      )}

      <div className={`layout__sidebar${showSidebar ? '' : ' layout__sidebar--closed'}`}>
        <Sidebar />
      </div>

      <div className={`layout__main${isMobile ? ' layout__main--full' : ''}`}>
        <Header
          onMenuClick={toggleSidebar}
          onOpenCreateModal={() => setIsModalOpen(true)}
        />
        <main className="layout__content">
          <Outlet />
          <CreateBoardModal
            isModalopen={isModalOpen}
            setIsModalOpen={setIsModalOpen}
          />
        </main>
      </div>
    </div>
  )
}

export default Layout
