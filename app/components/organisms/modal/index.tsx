import Button from "~/components/molecules/button";
import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";

interface ActionProps {
  text: string;
  icon?: React.ReactNode;
  to?: string;
  onClick?: () => void;
}

interface ModalProps {
  title: string;
  children?: React.ReactNode;
  onClose?: () => void;
  closeTo?: string;
  actions?: Record<string, ActionProps>;
}

const Modal = ({ title, closeTo, onClose, children }: ModalProps) => {
  return (
    <dialog open className="modal-wrapper">
      <div className="modal">
        <div className="modal-title">
          <h3>{title}</h3>
          {closeTo
            ? (
              <Button
                className="close"
                to={closeTo}
                size="small"
                color="warning"
                variant="inline"
              >
                <Icons.Cancel />
              </Button>
            )
            : onClose
            ? (
              <div className="close" onClick={onClose}>
                <Icons.Cancel />
              </div>
            )
            : null}
        </div>
        <Spacer block={0.5} />
        <div className="content">
          {children}
        </div>
      </div>
    </dialog>
  );
};

export default Modal;
