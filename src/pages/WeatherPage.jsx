import { Stack, Typography } from '@mui/material'

function WeatherPage() {
  return (
    <Stack spacing={1}>
      <Typography variant="h1">Weather</Typography>
      <Typography sx={{ color: 'text.secondary' }}>Current conditions and the 7-day forecast will appear here.</Typography>
    </Stack>
  )
}

export default WeatherPage
