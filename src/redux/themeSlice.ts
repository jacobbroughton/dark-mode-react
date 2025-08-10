import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { getLocalStorageTheme, getSystemTheme } from '../utils/commonUtils'

interface ThemeState {
  value: 'dark' | 'light'
}

const initialState: ThemeState = {
  value: getLocalStorageTheme() || getSystemTheme()
}

export const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<'dark' | 'light'>) => {
      state.value = action.payload
    }
  }
})

export const { setTheme } = themeSlice.actions

export default themeSlice.reducer