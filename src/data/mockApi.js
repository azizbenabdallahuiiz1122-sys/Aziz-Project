const wait = milliseconds => new Promise(resolve => setTimeout(resolve, milliseconds))

export async function simulateRequest(result, milliseconds = 350) {
  await wait(milliseconds)
  return result
}
