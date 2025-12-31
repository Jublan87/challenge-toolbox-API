import {
  FETCH_FILES_START,
  FETCH_FILES_SUCCESS,
  FETCH_FILES_FAILURE,
  SET_FILTER_FILE_NAME,
} from '../actions/types';

const initialState = {
  data: [],
  loading: false,
  error: null,
  filterFileName: null,
};

const filesReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_FILES_START:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case FETCH_FILES_SUCCESS:
      return {
        ...state,
        loading: false,
        data: action.payload,
        error: null,
      };
    case FETCH_FILES_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    case SET_FILTER_FILE_NAME:
      return {
        ...state,
        filterFileName: action.payload,
      };
    default:
      return state;
  }
};

export default filesReducer;
