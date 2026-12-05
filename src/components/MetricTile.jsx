import { Box, Paper, Stack, Typography } from '@mui/material'

function MetricTile({ icon, label, value }) {
  return (
    <Paper variant="outlined" sx={{ p: 2, height: '100%' }}>
      <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
        <Box aria-hidden="true" sx={{ display: 'flex', color: 'primary.main' }}>
          {icon}
        </Box>
        <Box>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {label}
          </Typography>
          <Typography variant="h6" component="p">
            {value}
          </Typography>
        </Box>
      </Stack>
    </Paper>
  )
}

export default MetricTile
