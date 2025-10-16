const info = document.getElementById('info')

info.innerText = `This app is using Node ${window.versionAPI.node()}, Chrome ${window.versionAPI.chrome()}, and Electron ${window.versionAPI.electron()}`


async function testPing() {
  const response = await  window.versionAPI.ping()
  console.log('response', response, Date.now())
}

testPing()