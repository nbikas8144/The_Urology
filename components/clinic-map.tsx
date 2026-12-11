"use client";

import { useState } from "react";
import { Icon } from "./icon";

export function ClinicMap({ embed, directions }: { embed: string; directions: string }) {
  const [show, setShow] = useState(false);
  return <section className="map-panel" aria-labelledby="map-heading">
    {show ? <iframe src={embed} title="Google Maps location of the Urology and Kidney Centre in Bhubaneswar" referrerPolicy="strict-origin-when-cross-origin" loading="lazy" allowFullScreen /> :
      <div className="map-placeholder">
        <span className="icon-tile"><Icon name="pin" size={26} /></span>
        <h2 id="map-heading">Find the clinic</h2>
        <p>Rahat Hospitals, Saheed Nagar, Bhubaneswar</p>
        <button className="button" type="button" onClick={() => setShow(true)}>Load Google Maps</button>
      </div>}
    {show && <div className="map-caption"><h2 id="map-heading">Find the clinic</h2><a className="text-link" href={directions}>Open directions in Google Maps</a></div>}
  </section>;
}
