import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Popover, ActionIcon } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { PlaylistSetAddForm } from "./playlist-set-add-form";

export function PlaylistSetAddButton() {
	const [opened, { set, toggle }] = useDisclosure(false);
	const title = 'Add a new playlist set'

	return (<Popover opened={opened} onChange={set}>
		<Popover.Target>
			<ActionIcon onClick={() => toggle()} variant="transparent" title={title} aria-label={title}>
				<FontAwesomeIcon icon={faPlus} />
			</ActionIcon>
		</Popover.Target>
		<Popover.Dropdown>
			<PlaylistSetAddForm callback={() => { set(false) }} />
		</Popover.Dropdown>
	</Popover>)
}