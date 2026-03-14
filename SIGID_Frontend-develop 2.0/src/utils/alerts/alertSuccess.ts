import Swal from "sweetalert2";

export default function alertSuccess(title: string, text: string) {
  Swal.fire({
    title: title,
    text: text,
    icon: "success"
  });
}