with open(r'c:\Users\vishr\OneDrive\Desktop\vish\style.css') as f:
    lines = f.readlines()

depth = 0
problems = []
for i, line in enumerate(lines, 1):
    old_depth = depth
    depth += line.count('{') - line.count('}')
    
    # Check for depth changes
    if i >= 1290 and i <= 1310:
        change = depth - old_depth
        if change != 0:
            print(f'Line {i}: depth {old_depth}->{depth}, change={change} | {line.rstrip()[:80]}')

print('\n--- Around line 5000 ---')
depth = 0
for i, line in enumerate(lines, 1):
    depth += line.count('{') - line.count('}')
    if i >= 4960 and i <= 4970:
        change = line.count('{') - line.count('}')
        print(f'Line {i}: depth={depth}, change={change} | {line.rstrip()[:80]}')

print('\n--- Check for unclosed rules ---')
depth = 0
last_open = None
for i, line in enumerate(lines, 1):
    old_depth = depth
    depth += line.count('{') - line.count('}')
    
    # When we open at any depth, track it
    if line.count('{') > line.count('}'):
        last_open = (i, line.rstrip()[:80], old_depth)

print(f'Last opened: Line {last_open[0]}: depth was {last_open[2]} -> {last_open[2] + 1}')
print(f'Content: {last_open[1]}')
print(f'Final depth: {depth}')
