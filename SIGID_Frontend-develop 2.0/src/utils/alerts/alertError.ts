import Swal from "sweetalert2";

export default function alertError(title: string, text: string, footer?: string) { // footer is optional
  Swal.fire({
    icon: "error",
    title: title,
    text: text,
    footer: footer
  });
}