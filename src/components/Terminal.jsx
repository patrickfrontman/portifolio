import { useEffect, useRef, useState } from 'react'
import { terminalHelp } from '../data'

const BOOT_LINES = [
  { t: '> initialising portfolio kernel...', c: '' },
  { t: '> loading modules: react, node, docker', c: '' },
  { t: '> authentication: verified ✔', c: 'ok' },
  { t: '> welcome to Patrick@dev', c: 'ok' },
]

export default function Terminal() {
  const [lines, setLines] = useState([])
  const [cmd, setCmd] = useState('')
  const [booted, setBooted] = useState(false)
  const inputRef = useRef(null)
  const bodyRef = useRef(null)

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      setLines((prev) => [...prev, BOOT_LINES[i]])
      i += 1
      if (i >= BOOT_LINES.length) {
        clearInterval(interval)
        setBooted(true)
      }
    }, 420)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight })
  }, [lines])

  const runCommand = (raw) => {
    const value = raw.trim().toLowerCase()
    const inputLine = { t: `$ ${raw}`, c: 'cmd' }

    if (!value) {
      setLines((prev) => [...prev, inputLine])
      return
    }

    const known = terminalHelp.find((h) => h.cmd === value)

    if (value === 'clear') {
      setLines([])
      return
    }

    if (known) {
      setLines((prev) => [
        ...prev,
        inputLine,
        { t: known.out, c: 'out' },
      ])
    } else {
      setLines((prev) => [
        ...prev,
        inputLine,
        { t: `command not found: ${value}. Type "help" to see available commands.`, c: 'out' },
      ])
    }
  }

  const onSubmit = (e) => {
    e.preventDefault()
    runCommand(cmd)
    setCmd('')
  }

  return (
    <div
      className="terminal-card"
      role="region"
      aria-label="Interactive terminal"
      onClick={() => booted && inputRef.current?.focus()}
    >
      <div className="terminal-bar">
        <span className="tdot red" />
        <span className="tdot yellow" />
        <span className="tdot green" />
        <span className="terminal-title">patrick@dev — bash</span>
      </div>
      <div className="terminal-body" ref={bodyRef}>
        {lines.map((line, idx) => (
          <div className="term-line" key={idx}>
            {line.c === 'cmd' && <span className="term-prompt">➜</span>}
            {line.c === 'ok' && <span className="term-prompt">✔</span>}
            {line.c === 'out' && <span className="term-prompt">›</span>}
            {line.c === '' && <span className="term-prompt" />}
            <span className={`term-${line.c || 'out'}`}>{line.t}</span>
          </div>
        ))}
        {booted && (
          <form className="term-input" onSubmit={onSubmit}>
            <span className="term-prompt">➜</span>
            <input
              ref={inputRef}
              value={cmd}
              onChange={(e) => setCmd(e.target.value)}
              placeholder="type 'help' to explore..."
              aria-label="Terminal command"
              autoComplete="off"
              spellCheck="false"
            />
          </form>
        )}
      </div>
    </div>
  )
}
