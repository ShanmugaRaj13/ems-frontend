import { createSlice } from '@reduxjs/toolkit';

let _id = 1;

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState: { items: [] },
  reducers: {
    addNotif: (state, { payload }) => {
      state.items.push({ id: _id++, ...payload });
    },
    removeNotif: (state, { payload }) => {
      state.items = state.items.filter((n) => n.id !== payload);
    },
  },
});

export const { addNotif, removeNotif } = notificationsSlice.actions;
export const selectNotifs = (s) => s.notifications.items;
export default notificationsSlice.reducer;

/** Convenience thunk: dispatch(toast('Saved!', 'success')) */
export const toast = (message, type = 'success', ms = 4200) => (dispatch) => {
  const id = _id;
  dispatch(addNotif({ message, type }));
  setTimeout(() => dispatch(removeNotif(id)), ms);
};
