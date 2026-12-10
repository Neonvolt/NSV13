// NSV13

import { Fragment } from 'inferno';
import { useBackend, useLocalState } from '../backend';
import { Button, Section, ProgressBar } from '../components';
import { Window } from '../layouts';

export const DeckGunAutoloader = (props, context) => {
  const { act, data } = useBackend(context);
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
            <Section title="Shell powder content (dT):">
              {Object.keys(data.parts).map(key => {
                let value = data.parts[key];
                return (
                  <Fragment key={key}>
                    <Button
                      content="Pack from loader"
                      icon="box"
<<<<<<< HEAD
                      disabled={!(value.loaded) || data.loaded === "Nothing"}
=======
                      disabled={!(value.loaded)}
>>>>>>> 8e4c448daeccfa2000a15cca3ed4f445d1e06088
                      onClick={() => act('load_powder', { target: value.id })}
                    />
                    <Button
                      content="Feed to loader"
                      icon="download"
                      onClick={() => act('pickup_powder', { target: value.id })}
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
<<<<<<< HEAD
          <Button content="Feed Shell to Gate"
            icon="upload"
            disabled={data.loaded !== "Nothing"}
            onClick={() => act('pickup_shell')} />
          <br />
=======
>>>>>>> 8e4c448daeccfa2000a15cca3ed4f445d1e06088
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
