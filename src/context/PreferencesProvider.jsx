import { PreferencesContext } from './PreferencesContext'
import { useLocalStorage } from '../hooks/useLocalStorage'

function PreferencesProvider({ children }) {
  const [storedUnit, setUnit] = useLocalStorage('weather-dashboard:unit', 'celsius')
  const [storedFavourites, setFavourites] = useLocalStorage('weather-dashboard:favourites', [])

  const unit = storedUnit === 'fahrenheit' ? 'fahrenheit' : 'celsius'
  const favourites = Array.isArray(storedFavourites) ? storedFavourites : []

  const isFavourite = (id) => favourites.some((favourite) => favourite.id === id)

  const addFavourite = (location) => {
    setFavourites((previous) => {
      const list = Array.isArray(previous) ? previous : []
      return list.some((favourite) => favourite.id === location.id) ? list : [...list, location]
    })
  }

  const removeFavourite = (id) => {
    setFavourites((previous) => {
      const list = Array.isArray(previous) ? previous : []
      return list.filter((favourite) => favourite.id !== id)
    })
  }

  const toggleFavourite = (location) => {
    if (isFavourite(location.id)) {
      removeFavourite(location.id)
    } else {
      addFavourite(location)
    }
  }

  const value = {
    unit,
    setUnit,
    favourites,
    isFavourite,
    addFavourite,
    removeFavourite,
    toggleFavourite,
  }

  return <PreferencesContext value={value}>{children}</PreferencesContext>
}

export default PreferencesProvider
