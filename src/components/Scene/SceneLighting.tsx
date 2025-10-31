export function SceneLighting() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#F9ECF8" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#61025F" />
    </>
  );
}