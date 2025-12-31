import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchFiles } from '../store/actions/filesActions';

export const useFiles = () => {
  const dispatch = useDispatch();
  const { data, loading, error, filterFileName } = useSelector(
    (state) => state.files
  );

  useEffect(() => {
    dispatch(fetchFiles(filterFileName));
  }, [dispatch, filterFileName]);

  return { data, loading, error, filterFileName };
};
