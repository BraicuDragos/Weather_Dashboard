import { useState } from 'react'
import { Box, Button, TextField } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'

function validateQuery(value) {
  const trimmed = value.trim()

  if (trimmed.length < 2) {
    return 'Enter at least 2 characters.'
  }

  if (trimmed.length > 100) {
    return 'Use 100 characters or fewer.'
  }

  return ''
}

function SearchForm({ initialQuery = '', onSearch }) {
  const [query, setQuery] = useState(initialQuery)
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const message = validateQuery(query)
    setError(message)

    if (!message) {
      onSearch(query.trim())
    }
  }

  const handleChange = (event) => {
    setQuery(event.target.value)

    if (error) {
      setError('')
    }
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      setQuery('')
      setError('')
    }
  }

  return (
    <Box
      component="form"
      role="search"
      noValidate
      onSubmit={handleSubmit}
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        alignItems: { sm: 'flex-start' },
        gap: 1.5,
      }}
    >
      <TextField
        label="City or place"
        value={query}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        error={Boolean(error)}
        helperText={error || 'For example: Sibiu, Paris or Springfield. Press Escape to clear.'}
        autoComplete="off"
        fullWidth
      />
      <Button
        type="submit"
        variant="contained"
        size="large"
        startIcon={<SearchIcon />}
        sx={{ height: 56, px: 4, flexShrink: 0 }}
      >
        Search
      </Button>
    </Box>
  )
}

export default SearchForm
