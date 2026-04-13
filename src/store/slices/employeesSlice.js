// ============================================================
// EMS Pro — employeesSlice
//
// Spring Boot returns employees as a paginated ApiResponse:
// {
//   "success": true,
//   "data": {
//     "content": [...],   // the employee array
//     "totalElements": 20,
//     "totalPages": 2,
//     "number": 0,        // current page
//     "size": 10
//   }
// }
//
// For ADD / UPDATE / DELETE the response is:
// { "success": true, "data": { ...employeeObject } }
// ============================================================

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { employeeService } from '../../services/employeeService';
import { toast } from './notificationsSlice';

// ── Async thunks ─────────────────────────────────────────────

export const fetchEmployees = createAsyncThunk(
  'employees/fetchAll',
  async (params = {}, { rejectWithValue }) => {
    try {
      // Pass query params: page, size, sortBy, sortDir, keyword, department, status
      const { data } = await employeeService.getAll(params);
      // data is ApiResponse body: { success, data: Page<Employee>, ... }
      const page = data.data; // Spring Page object
      return Array.isArray(page)
        ? page                                     // backend returned flat array
        : (page?.content || page?.data || page || []); // standard Page or nested
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch employees');
    }
  }
);

export const addEmployee = createAsyncThunk(
  'employees/add',
  async (payload, { dispatch, rejectWithValue }) => {
    try {
      const { data } = await employeeService.create(payload);
      const emp = data.data || data; // unwrap ApiResponse
      dispatch(toast(`${payload.firstName || payload.name} added successfully!`, 'success'));
      return emp;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to add employee');
    }
  }
);

export const updateEmployee = createAsyncThunk(
  'employees/update',
  async ({ id, payload }, { dispatch, rejectWithValue }) => {
    try {
      const { data } = await employeeService.update(id, payload);
      const emp = data.data || data;
      dispatch(toast('Employee updated successfully!', 'success'));
      return emp;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to update employee');
    }
  }
);

export const deleteEmployee = createAsyncThunk(
  'employees/delete',
  async ({ id, name }, { dispatch, rejectWithValue }) => {
    try {
      await employeeService.remove(id);
      dispatch(toast(`${name || 'Employee'} removed.`, 'success'));
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to delete employee');
    }
  }
);

// ── Slice ─────────────────────────────────────────────────────
const employeesSlice = createSlice({
  name: 'employees',
  initialState: {
    list:         [],
    status:       'idle',
    error:        null,
    search:       '',
    deptFilter:   '',
    statusFilter: '',
    sortField:    'firstName',
    sortDir:      'asc',
    page:         1,
    pageSize:     10,
  },
  reducers: {
    setSearch:       (s, a) => { s.search = a.payload;       s.page = 1; },
    setDeptFilter:   (s, a) => { s.deptFilter = a.payload;   s.page = 1; },
    setStatusFilter: (s, a) => { s.statusFilter = a.payload; s.page = 1; },
    setSort: (s, a) => {
      if (s.sortField === a.payload) s.sortDir = s.sortDir === 'asc' ? 'desc' : 'asc';
      else { s.sortField = a.payload; s.sortDir = 'asc'; }
    },
    setPage:     (s, a) => { s.page = a.payload; },
    setPageSize: (s, a) => { s.pageSize = a.payload; s.page = 1; },
    clearFilters: (s)   => { s.search=''; s.deptFilter=''; s.statusFilter=''; s.page=1; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmployees.pending,   (s) => { s.status='loading'; s.error=null; })
      .addCase(fetchEmployees.fulfilled, (s, a) => { s.status='succeeded'; s.list=a.payload; })
      .addCase(fetchEmployees.rejected,  (s, a) => { s.status='failed'; s.error=a.payload; })
      .addCase(addEmployee.fulfilled,    (s, a) => { s.list.push(a.payload); })
      .addCase(addEmployee.rejected,     (s, a) => { s.error=a.payload; })
      .addCase(updateEmployee.fulfilled, (s, a) => {
        const i = s.list.findIndex((e) => e.id === a.payload.id);
        if (i !== -1) s.list[i] = a.payload;
      })
      .addCase(updateEmployee.rejected,  (s, a) => { s.error=a.payload; })
      .addCase(deleteEmployee.fulfilled, (s, a) => {
        s.list = s.list.filter((e) => e.id !== a.payload);
      })
      .addCase(deleteEmployee.rejected,  (s, a) => { s.error=a.payload; });
  },
});

export const {
  setSearch, setDeptFilter, setStatusFilter,
  setSort, setPage, setPageSize, clearFilters,
} = employeesSlice.actions;

export const selectStatus    = (s) => s.employees.status;
export const selectError     = (s) => s.employees.error;
export const selectTableCtrl = (s) => s.employees;

export const selectPaged = (state) => {
  const { list, search, deptFilter, statusFilter, sortField, sortDir, page, pageSize } = state.employees;

  let result = [...list];

  if (search) {
    const q = search.toLowerCase();
    result = result.filter((e) =>
      [e.firstName, e.lastName, e.name, e.email, e.department, e.jobTitle]
        .filter(Boolean).some((v) => v.toLowerCase().includes(q))
    );
  }
  if (deptFilter)   result = result.filter((e) => e.department === deptFilter);
  if (statusFilter) result = result.filter((e) => e.status === statusFilter);

  if (sortField) {
    result.sort((a, b) => {
      const av = String(a[sortField] ?? '').toLowerCase();
      const bv = String(b[sortField] ?? '').toLowerCase();
      const c  = av < bv ? -1 : av > bv ? 1 : 0;
      return sortDir === 'desc' ? -c : c;
    });
  }

  const total      = result.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage   = Math.min(page, totalPages);
  const start      = (safePage - 1) * pageSize;

  return { employees: result.slice(start, start + pageSize), total, totalPages, page: safePage, pageSize };
};

export const selectStats = (s) => {
  const list = s.employees.list;
  const deptMap = list.reduce((acc, e) => {
    const d = e.department || 'Other';
    acc[d] = (acc[d] || 0) + 1;
    return acc;
  }, {});
  return {
    total:    list.length,
    active:   list.filter((e) => e.status === 'Active' || e.status === 'ACTIVE').length,
    onLeave:  list.filter((e) => e.status === 'On Leave' || e.status === 'ON_LEAVE').length,
    inactive: list.filter((e) => e.status === 'Inactive' || e.status === 'INACTIVE').length,
    deptData: Object.entries(deptMap).map(([name, count]) => ({ name, count })),
    avgSalary: list.length
      ? Math.round(list.reduce((s, e) => s + Number(e.salary || 0), 0) / list.length) : 0,
    recentHires: [...list]
      .sort((a, b) => new Date(b.joiningDate||b.joinDate||0) - new Date(a.joiningDate||a.joinDate||0))
      .slice(0, 5),
  };
};

export default employeesSlice.reducer;
