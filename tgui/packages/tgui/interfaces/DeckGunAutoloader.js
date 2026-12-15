// NSV13

import { Fragment } from 'inferno';
import { useBackend, useLocalState } from '../backend';
import { Button, Section, ProgressBar } from '../components';
import { Window } from '../layouts';

export const DeckGunAutoloader = (props, context) => {
  const { act, data } = useBackend(context);
  const [autoPack, setAutoPack] = useLocalState(context, 'autoPack', false);
  return (
    <Window
      resizable
      theme="hackerman"
      width={500}
      height={400}>
      <Window.Content scrollable>
        <Section title="Naval Artillery Cannon">
          <Section title="Loaded:">
            {data.loaded}
          </Section>
          {!!data.parts && (
            <Section
              title="Shell powder content (dT):"
              buttons={
                <Button.Checkbox
                  checked={autoPack}
                  content="Auto-pack"
                  onClick={() => setAutoPack(!autoPack)}
                />
              }>
              {Object.keys(data.parts).map(key => {
                let value = data.parts[key];
                return (
                  <Fragment key={key}>
                    <Button
                      content="Pack from loader"
                      icon="box"
                      disabled={!(value.loaded) || data.loaded === "Nothing"}
                      onClick={() => act('load_powder', { target: value.id })}
                    />
                    <Button
                      content="Feed to loader"
                      icon="download"
                      onClick={() => {
                        act('pickup_powder', { target: value.id });
                        if (autoPack && data.loaded !== "Nothing") {
                          setTimeout(() => {
                            act('load_powder', { target: value.id });
                          }, 4000);
                        }
                      }}
                    />
                    <br />
                  </Fragment>
                );
              })}
            </Section>
          )}
          <ProgressBar
            value={(data.speed / data.max_speed * 100) * 0.01}
            ranges={{
              good: [0.4, Infinity],
              average: [0.15, 0.4],
              bad: [-Infinity, 0.4],
            }} />
          <br />
          <br />
        </Section>
        <Section title="Turret Ammunition:">
          <Button content="Load Shell"
            icon="upload"
            disabled={data.loaded !== "Nothing"}
            onClick={() => act('pickup_shell')} />
          <br />
          <Button content="Feed Shell"
            icon="exclamation-triangle"
            disabled={!data.can_load}
            onClick={() => act('load')} />
          <br />
          <br />
          <ProgressBar
            value={(data.ammo / data.max_ammo * 100) * 0.01}
            ranges={{
              good: [0.4, Infinity],
              average: [0.15, 0.4],
              bad: [-Infinity, 0.4],
            }} />
        </Section>

      </Window.Content>
    </Window>
  );
};
