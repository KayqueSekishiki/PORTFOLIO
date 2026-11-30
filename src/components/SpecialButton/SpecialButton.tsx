import Image from "next/image";
import Link from "next/link";
import styles from "./SpecialButton.module.scss";
import ArrowRightIcon from "@/assets/arrow-right-icon.svg";

type SpecialButtonProps = {
  href: string;
  label: string;
};

const SpecialButton = ({ href, label }: SpecialButtonProps) => {
  return (
    <Link className={styles.cta} href={href} rel="noopener noreferrer">
      {label}
      <Image
        className={styles.buttonIcon}
        src={ArrowRightIcon}
        alt=""
        aria-hidden="true"
      />
    </Link>
  );
};

export default SpecialButton;
