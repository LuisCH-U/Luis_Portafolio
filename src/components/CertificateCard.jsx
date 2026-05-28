export default function CertificateCard({
  title,
  issuer,
  file,
}) {

  const isPdf =
    typeof file === "string" &&
    file.toLowerCase().includes(".pdf");

  return (
    <a
      href={file}
      target="_blank"
      rel="noopener noreferrer"
      className="
        group
        relative
        h-[350px]
        overflow-hidden
        rounded-[2rem]
        border border-white/10
        bg-white/5
        backdrop-blur-xl
        transition duration-500
        hover:-translate-y-2
        hover:border-white/20
        hover:shadow-2xl
        block
      "
    >

      {/* FRONT */}
      <div
        className="
          absolute inset-0
          flex flex-col items-center justify-center
          text-center
          p-8
          transition duration-500
          group-hover:opacity-0
        "
      >

        <div className="text-7xl mb-6">
          {isPdf ? "📄" : "📄"}
        </div>

        <h3 className="text-2xl font-bold mb-3">
          {title}
        </h3>

        <p className="text-gray-400">
          {issuer}
        </p>

      </div>

      {/* BACK */}
      <div
        className="
          absolute inset-0
          opacity-0
          group-hover:opacity-100
          transition duration-500
          bg-black/90
          flex flex-col items-center justify-center
          p-6
        "
      >

        {/* IMAGE */}
        {!isPdf ? (
          <img
            src={file}
            alt={title}
            className="
              max-h-[220px]
              max-w-full
              object-contain
              rounded-xl
              mb-6
              transition duration-700
              group-hover:scale-105
            "
          />
        ) : (
          <div className="text-center mb-6">

            <div className="text-8xl mb-4">
              📄
            </div>

            <p className="text-lg text-gray-300">
              Documento PDF
            </p>

          </div>
        )}

        {/* BUTTON */}
        <div
          className="
            px-6 py-3
            rounded-2xl
            bg-white text-black
            font-semibold
            hover:scale-105
            transition
          "
        >
          Ver certificado
        </div>

      </div>

    </a>
  );
}