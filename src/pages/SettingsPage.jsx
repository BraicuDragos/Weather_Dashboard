import { Stack, Typography } from '@mui/material'

function SettingsPage() {
  return (
    <Stack spacing={1}>
      <Typography variant="h1">Settings</Typography>
      <Typography sx={{ color: 'text.secondary' }}>Temperature unit and theme preferences will appear here.</Typography>
    </Stack>
  )
}

export default SettingsPage
