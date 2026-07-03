import { useContext } from 'react'
import { NotificationContext } from 'src/context/NotificationContext'

export const useNotification = () => useContext(NotificationContext)
