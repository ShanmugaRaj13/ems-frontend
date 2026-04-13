import { useDispatch, useSelector } from 'react-redux';
import {
  fetchEmployees, addEmployee, updateEmployee, deleteEmployee,
  selectStatus, selectError, selectPaged, selectStats, selectTableCtrl,
  setSearch, setDeptFilter, setStatusFilter, setSort, setPage, setPageSize, clearFilters,
} from '../store/slices/employeesSlice';

/**
 * useEmployees — all employee state + dispatch helpers in one hook.
 */
const useEmployees = () => {
  const dispatch = useDispatch();
  const status   = useSelector(selectStatus);
  const error    = useSelector(selectError);
  const paged    = useSelector(selectPaged);
  const stats    = useSelector(selectStats);
  const ctrl     = useSelector(selectTableCtrl);

  return {
    // state
    status, error,
    paged, stats, ctrl,
    // fetch
    load:   ()          => dispatch(fetchEmployees()),
    // CRUD
    add:    (data)      => dispatch(addEmployee(data)),
    update: (id, data)  => dispatch(updateEmployee({ id, payload: data })),
    remove: (id, name)  => dispatch(deleteEmployee({ id, name })),
    // table controls
    setSearch:       (v) => dispatch(setSearch(v)),
    setDeptFilter:   (v) => dispatch(setDeptFilter(v)),
    setStatusFilter: (v) => dispatch(setStatusFilter(v)),
    setSort:         (f) => dispatch(setSort(f)),
    setPage:         (p) => dispatch(setPage(p)),
    setPageSize:     (n) => dispatch(setPageSize(n)),
    clearFilters:    ()  => dispatch(clearFilters()),
  };
};

export default useEmployees;
