import Swal from "sweetalert2";

export function useAlerts(){
    function ConfirmAlert(){
        Swal.fire({
        title: "The Internet?",
        text: "That thing is still around?",
        icon: "question"
        });
    }

    function doubleAlert(){
        Swal.fire({
            title: "Segundo Alerta",
            text: "Texto do segundo ",
            icon: "question"
        }).then((result)=>{
            Swal.fire({
                position: "top-end",
                toast: true,
                icon: 'sucess',
                title: "Produto Adicional",
                showConfirmButton: false,
                timer: 2000,
                timerProgressBar: true,
            });
        });
    }
    return {ConfirmAlert};
}