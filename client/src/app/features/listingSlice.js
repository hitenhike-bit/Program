import { createSlice } from '@reduxjs/toolkit'
import {dummyListings} from '../../assets/assets'


const listingSlice = createSlice({
    name: 'listing',
    initialState: {
        listing : dummyListings,
        userListings: dummyListings,
        balance:{
            earned: 0,
            withdrawn: 0,
            available: 0
        }

    },
    reducers: {
        setListing: (state, action) => {
            state.listing = action.payload
        }
    }
})

export const { setListing } = listingSlice.actions
export default listingSlice.reducer