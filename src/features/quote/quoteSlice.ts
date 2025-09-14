import {createSlice} from "@reduxjs/toolkit";
import {fetchQuote} from "../api/accountApi.ts";



const quoteSlice = createSlice({
    name: 'quote',
    initialState: 'Winter is coming',
    reducers: {},
    extraReducers: builder=> {
        builder
            .addCase(fetchQuote.pending, ()=> 'Pending...')
            .addCase(fetchQuote.rejected, ()=> 'Failed to fetch')
            .addCase(fetchQuote.fulfilled, ( _state, action)=> action.payload)
    }
})


export default quoteSlice.reducer;