import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface EnquiryState {
  name: string
  phone: string
  service: string
  message: string
}

interface EnquiryField {
  field: keyof EnquiryState
  value: string
}

const initialState: EnquiryState = {
  name: '',
  phone: '',
  service: 'RO purifier service',
  message: '',
}

const enquirySlice = createSlice({
  name: 'enquiry',
  initialState,
  reducers: {
    setEnquiryField(state, action: PayloadAction<EnquiryField>) {
      state[action.payload.field] = action.payload.value
    },
    resetEnquiry: () => initialState,
  },
})

export const { resetEnquiry, setEnquiryField } = enquirySlice.actions
export default enquirySlice.reducer
