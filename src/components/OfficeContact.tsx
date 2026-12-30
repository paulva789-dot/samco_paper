import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaRegClock } from "react-icons/fa";

import { telHref } from "../data/company";
import type { Branch } from "../data/company";
import { useLanguage } from "../i18n/useLanguage";
import "../styles/OfficeContact.css";

interface OfficeContactProps {
  office: Branch;
  /** Add the opening hours, which are the same for every office. */
  hours?: boolean;
  /** Let the icons stand for the labels; screen readers still hear the words. */
  compact?: boolean;
}

/**
 * Address, telephone and email for one office. The locations page, the contact page
 * and the footer all use this, so an office reads the same wherever it appears.
 */
function OfficeContact({ office, hours = false, compact = false }: OfficeContactProps) {
  const { t } = useLanguage();
  const labelClass = compact ? "srOnly" : undefined;

  return (
    <dl className={compact ? "officeContact isCompact" : "officeContact"}>
      <div>
        <dt>
          <FaMapMarkerAlt aria-hidden="true" />
          <span className={labelClass}>{t.common.address}</span>
        </dt>
        <dd>{office.address}</dd>
      </div>

      <div>
        <dt>
          <FaPhoneAlt aria-hidden="true" />
          <span className={labelClass}>{t.common.telephone}</span>
        </dt>
        {office.phones.map((phone) => (
          <dd key={phone}>
            <a href={telHref(phone)}>{phone}</a>
          </dd>
        ))}
      </div>

      <div>
        <dt>
          <FaEnvelope aria-hidden="true" />
          <span className={labelClass}>{t.common.email}</span>
        </dt>
        {office.emails.map((email) => (
          <dd key={email}>
            <a href={`mailto:${email}`}>{email}</a>
          </dd>
        ))}
      </div>

      {hours && (
        <div>
          <dt>
            <FaRegClock aria-hidden="true" />
            <span className={labelClass}>{t.common.hours}</span>
          </dt>
          <dd>{t.common.hoursWeekdays}</dd>
          <dd>{t.common.hoursSaturday}</dd>
        </div>
      )}
    </dl>
  );
}

export default OfficeContact;
