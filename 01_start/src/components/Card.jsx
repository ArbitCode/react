import Button from './Button'

function Card({ title = 'Paper Card' }) {
  return (
    <div className="max-w-sm bg-white border border-gray-200 rounded-xl mt-8 shadow-md overflow-hidden hover:shadow-xl transition duration-300">
      <img
        className="object-cover w-full h-48"
        src="https://images.unsplash.com/photo-1772379929979-483596bc399e"
        alt="sample image"
      />
      <div className="p-4">
        <h2 className="text-xl text-pink-800 font-semibold justify-center flex w-full mt-2">
          {title}
        </h2>
        <p className="mt-2 text-gray-600 text-sm">
          A paper plane is a simple toy made by folding a sheet of paper into an
          aerodynamic shape that can glide through the air. It is a fun and
          educational tool, often used to explore basic principles of flight,
          such as lift, drag, and thrust. People of all ages enjoy making and
          flying paper planes, experimenting with different designs to achieve
          longer distances or tricks. Despite its simplicity, it sparks
          creativity and curiosity about physics.
        </p>
        <Button />
      </div>
    </div>
  )
}

export default Card
