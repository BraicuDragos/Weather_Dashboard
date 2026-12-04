import WbSunnyIcon from '@mui/icons-material/WbSunny'
import NightsStayIcon from '@mui/icons-material/NightsStay'
import WbCloudyIcon from '@mui/icons-material/WbCloudy'
import CloudIcon from '@mui/icons-material/Cloud'
import DehazeIcon from '@mui/icons-material/Dehaze'
import GrainIcon from '@mui/icons-material/Grain'
import UmbrellaIcon from '@mui/icons-material/Umbrella'
import AcUnitIcon from '@mui/icons-material/AcUnit'
import ThunderstormIcon from '@mui/icons-material/Thunderstorm'
import HelpIcon from '@mui/icons-material/Help'
import { getWeatherInfo } from '../utils/weather'

const icons = {
  clear: WbSunnyIcon,
  'partly-cloudy': WbCloudyIcon,
  cloudy: CloudIcon,
  fog: DehazeIcon,
  drizzle: GrainIcon,
  rain: UmbrellaIcon,
  snow: AcUnitIcon,
  thunderstorm: ThunderstormIcon,
  unknown: HelpIcon,
}

function WeatherIcon({ code, isDay = true, sx }) {
  const { type } = getWeatherInfo(code)
  const Icon = type === 'clear' && !isDay ? NightsStayIcon : icons[type]

  return <Icon aria-hidden="true" sx={sx} />
}

export default WeatherIcon
