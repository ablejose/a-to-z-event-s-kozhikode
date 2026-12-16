import { Fragment } from "react";
import { contactPhones, telHref } from "@/config/site";

export default function PhoneNumbers({ onCall }: { onCall?: () => void }) {
  return (
    <span>
      {contactPhones.map((number, index) => (
        <Fragment key={number}>
          {index > 0 && ", "}
          <a className="link-underline whitespace-nowrap" href={telHref(number)} onClick={onCall}>
            {number.replace(/^\+91(?=\d{10}$)/, "")}
          </a>
        </Fragment>
      ))}
    </span>
  );
}
