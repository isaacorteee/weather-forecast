function InfoCard({ title, value }) {
  return (
    <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 text-white shadow-xl">
      <h3 className="text-gray-300 text-sm">
        {title}
      </h3>

      <p className="text-2xl font-semibold mt-2">
        {value}
      </p>
    </div>
  );
}

export default InfoCard;