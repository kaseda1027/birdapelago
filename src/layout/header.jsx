import { MdInfoOutline } from "react-icons/md";

import './header.css';

const ICON_SIZE = 25;

export default function Header() {
  return (
    <>
      <section id="header">
        <p id="title">BIRDAPELAGO</p>
        <MdInfoOutline id="header-icon" size={ICON_SIZE} />
      </section>
      <div id="spacer" />
    </>
  );
}