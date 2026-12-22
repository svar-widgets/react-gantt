import { useCallback, useEffect, useMemo, useRef } from 'react';
import { Grid } from '@svar-ui/react-grid';
import { locateID } from '@svar-ui/lib-dom';
import './GridSection.css';

function GridSection(props) {
	const {
		columns,
		data,
		onAction,
		onEdit,
		sizes,
		onInit,
		readonly = false,
	} = props;

	const gridColumns = useMemo(
		() =>
			readonly
				? columns
						.filter(col => col.id !== 'delete')
						.map(col => ({ ...col, editor: undefined }))
				: columns,
		[readonly, columns],
	);

	const onActionRef = useRef(onAction);
	const onEditRef = useRef(onEdit);
	const onInitRef = useRef(onInit);

	useEffect(() => {
		onActionRef.current = onAction;
		onEditRef.current = onEdit;
		onInitRef.current = onInit;
	}, [onAction, onEdit, onInit]);

	function onClick(e) {
		const id = locateID(e);
		const action = e.target.dataset.action;
		if (action) e.preventDefault();
		if (id && action) onActionRef.current?.(id, action);
	}

	const init = useCallback((tApi) => {
		onInitRef.current?.(tApi);
		tApi.on('update-cell', (ev) => {
			const { id, column, value } = ev;
			onEditRef.current?.(id, column, value);
		});
	}, []);

	return (
		<div className="wx-table wx-aaadQkXy" onClick={onClick}>
			<Grid
				init={init}
				columns={gridColumns}
				data={data}
				select={false}
				columnStyle={col =>
					`wx-editor-cell wx-text-${col.align} ${col.id === 'delete' ? 'wx-action' : ''}`}
				sizes={sizes || {}}
			/>
		</div>
	);
}

export default GridSection;
