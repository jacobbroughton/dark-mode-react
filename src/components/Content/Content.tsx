import { useAppDispatch, useAppSelector } from '../../redux/hooks'
import { getOppositeTheme } from '../../utils/commonUtils'
import { setTheme } from '../../redux/themeSlice'
import './Content.css'

const Content = () => {
  const dispatch = useAppDispatch()
  const theme = useAppSelector(state => state.theme)

   function handleThemeToggle () {    
      localStorage.setItem('demo-theme', theme.value === 'light' ? 'dark' : 'light')
      
      dispatch(setTheme(theme.value === "light" ? "dark" : "light"));
    };

  return (
    <div className='content'>
      <p className={`${theme.value}`}>Current mode: {theme.value} mode</p>
      <button className={`theme-toggle-button ${theme.value}`} onClick={handleThemeToggle}>
        Toggle {getOppositeTheme(theme.value)} mode
      </button>
    </div>
  )
}

export default Content