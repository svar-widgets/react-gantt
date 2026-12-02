import { useContext } from 'react';
import storeContext from '../../context';

function HeaderCellWrapper({ row, column, cell, onAction }) {
  const api = useContext(storeContext);
  const Cell = cell._cell;

  return Cell ? (
    <Cell api={api} row={row} column={column} cell={cell} onAction={onAction} />
  ) : null;
}

export default HeaderCellWrapper;
