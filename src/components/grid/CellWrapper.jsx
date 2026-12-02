import { useContext } from 'react';
import storeContext from '../../context';

function CellWrapper({ row, column, onAction }) {
  const api = useContext(storeContext);
  const Cell = column._cell;

  return Cell ? (
    <Cell row={row} column={column} onAction={onAction} api={api} />
  ) : null;
}

export default CellWrapper;
