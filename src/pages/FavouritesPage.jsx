import { Stack, Typography } from '@mui/material'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

function FavouritesPage() {
  useDocumentTitle('Favourites')

  return (
    <Stack spacing={1}>
      <Typography variant="h1">Favourite locations</Typography>
      <Typography sx={{ color: 'text.secondary' }}>Saved locations will appear here.</Typography>
    </Stack>
  )
}

export default FavouritesPage
