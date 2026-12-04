import { Stack, Typography } from '@mui/material'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

function HomePage() {
  useDocumentTitle('Search')

  return (
    <Stack spacing={1}>
      <Typography variant="h1">Search the weather</Typography>
      <Typography sx={{ color: 'text.secondary' }}>Search for a place and resolve duplicate names here.</Typography>
    </Stack>
  )
}

export default HomePage
