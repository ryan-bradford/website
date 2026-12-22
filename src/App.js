import { useContext } from 'react'
import { ThemeContext } from './contexts/theme'
import { about } from './portfolio'
import './App.css'

const App = () => {
  const [{ themeName, toggleTheme }] = useContext(ThemeContext)

  return (
    <main className={`page ${themeName}`}>
      <div className='page__inner'>
        <h1 className='page__name'>{about.name}</h1>
        <p className='page__role'>{about.role}</p>

        {about.paragraphs.map((text) => (
          <p className='page__para' key={text}>
            {text}
          </p>
        ))}

        <ul className='page__links'>
          {about.links.map(({ label, href }) => (
            <li key={label}>
              <a href={href} className='page__link'>
                {label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type='button'
          className='page__theme'
          onClick={toggleTheme}
          aria-label='Toggle color theme'
        >
          {themeName === 'dark' ? 'light mode' : 'dark mode'}
        </button>
      </div>
    </main>
  )
}

export default App
