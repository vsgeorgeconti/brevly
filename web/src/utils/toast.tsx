import toast from 'react-hot-toast'

function ErrorToast({ title, message }: { title: string; message: string }) {
  return (
    <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }} className="flex items-start gap-3 px-4 py-3">
      <div className="w-5 h-5 rounded-full bg-danger flex items-center justify-center shrink-0 mt-0.5">
        <span className="text-white text-[10px] font-bold leading-none">!</span>
      </div>
      <div className="flex flex-col gap-0.5">
        <span className="text-md font-semibold text-gray-600">{title}</span>
        <span className="text-md text-gray-400">{message}</span>
      </div>
    </div>
  )
}

function SuccessToast({ message }: { message: string }) {
  return (
    <div style={{ background: '#EFF6FF', border: '1px solid #BFDBFE', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }} className="flex items-center gap-3 px-4 py-3">
      <div className="w-5 h-5 rounded-full bg-blue-base flex items-center justify-center shrink-0">
        <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
          <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <span className="text-md font-semibold text-gray-600">{message}</span>
    </div>
  )
}

export function toastError(title: string, message: string) {
  toast.custom(<ErrorToast title={title} message={message} />)
}

export function toastSuccess(message: string) {
  toast.custom(<SuccessToast message={message} />)
}
