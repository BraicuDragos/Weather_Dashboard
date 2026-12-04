import { Paper, Skeleton, Stack } from '@mui/material'

function ListSkeleton({ rows = 4 }) {
  return (
    <Paper variant="outlined" role="status" aria-label="Loading results" sx={{ p: 2 }}>
      <Stack spacing={2}>
        {Array.from({ length: rows }, (_, index) => (
          <Stack key={index} spacing={0.5}>
            <Skeleton variant="text" width="35%" height={28} />
            <Skeleton variant="text" width="60%" />
          </Stack>
        ))}
      </Stack>
    </Paper>
  )
}

export default ListSkeleton
