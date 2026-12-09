import { useEffect, useRef, useState, FunctionComponent, MouseEvent } from 'react';
import {
  Bullseye,
  Brand,
  DropdownList,
  DropdownItem,
  DropdownGroup,
  Select,
  SelectList,
  SelectOption,
  SkipToContent
} from '@patternfly/react-core';

import ChatbotToggle from '@patternfly/chatbot/dist/dynamic/ChatbotToggle';
import Chatbot, { ChatbotDisplayMode } from '@patternfly/chatbot/dist/dynamic/Chatbot';
import ChatbotContent from '@patternfly/chatbot/dist/dynamic/ChatbotContent';
import ChatbotWelcomePrompt from '@patternfly/chatbot/dist/dynamic/ChatbotWelcomePrompt';
import ChatbotFooter, { ChatbotFootnote } from '@patternfly/chatbot/dist/dynamic/ChatbotFooter';
import MessageBar from '@patternfly/chatbot/dist/dynamic/MessageBar';
import MessageBox from '@patternfly/chatbot/dist/dynamic/MessageBox';
import Message, { MessageProps } from '@patternfly/chatbot/dist/dynamic/Message';
import ChatbotConversationHistoryNav, {
  Conversation
} from '@patternfly/chatbot/dist/dynamic/ChatbotConversationHistoryNav';
import ChatbotHeader, {
  ChatbotHeaderMenu,
  ChatbotHeaderMain,
  ChatbotHeaderTitle,
  ChatbotHeaderActions,
  ChatbotHeaderSelectorDropdown,
  ChatbotHeaderOptionsDropdown
} from '@patternfly/chatbot/dist/dynamic/ChatbotHeader';

import { RhUiExpandIcon, RhUiOpenDrawerRightIcon, RhUiRestoreWindowIcon } from '@patternfly/react-icons';
import PFHorizontalLogoColor from '../UI/PF-HorizontalLogo-Color.svg';
import PFHorizontalLogoReverse from '../UI/PF-HorizontalLogo-Reverse.svg';
import PFIconLogoColor from '../UI/PF-IconLogo-Color.svg';
import PFIconLogoReverse from '../UI/PF-IconLogo-Reverse.svg';
import userAvatar from '../Messages/user_avatar.svg';
import { getTrackingProviders } from '@patternfly/chatbot/dist/dynamic/tracking';
import { InitProps } from '@patternfly/chatbot/dist/dynamic/tracking';
import '@patternfly/react-core/dist/styles/base.css';
import '@patternfly/chatbot/dist/css/main.css';

const footnoteProps = {
  label: 'Always review AI-generated content prior to use.'
};

const markdown = `A paragraph with *emphasis* and **strong importance**.

> A block quote with ~strikethrough~ and a URL: https://reactjs.org.

Here is an inline code - \`() => void\`

Here is some YAML code:

~~~yaml
apiVersion: helm.openshift.io/v1beta1/
kind: HelmChartRepository
metadata:
  name: azure-sample-repo0oooo00ooo
spec:
  connectionConfig:
  url: https://raw.githubusercontent.com/Azure-Samples/helm-charts/master/docs
~~~

Here is some JavaScript code:

~~~js
const MessageLoading = () => (
  <div className="pf-chatbot__message-loading">
    <span className="pf-chatbot__message-loading-dots">
      <span className="pf-v6-screen-reader">Loading message</span>
    </span>
  </div>
);

export default MessageLoading;

~~~
`;

// It's important to set a date and timestamp prop since the Message components re-render.
// The timestamps re-render with them.
const date = new Date();

const initProps: InitProps = {
  verbose: false,
  segmentKey: 'TODO-key', // TODO add your key here
  posthogKey: 'TODO-key',
  umamiKey: 'TODO-key',
  umamiHostUrl: 'http://localhost:3000', // TODO where is your Umami installation?
  console: true,
  something: 'test'
};

const tracking = getTrackingProviders(initProps);
tracking.identify('user-123', { superUser: true }); // TODO get real user id + properties
tracking.trackPageView(window.location.href);

const actionEventName = 'MessageAction';
const initialMessages: MessageProps[] = [
  {
    id: '1',
    role: 'user',
    content: 'Hello, can you give me an example of what you can do?',
    name: 'User',
    avatar: userAvatar,
    timestamp: date.toLocaleString(),
    avatarProps: { isBordered: true }
  },
  {
    id: '2',
    role: 'bot',
    content: markdown,
    name: 'Bot',
    timestamp: date.toLocaleString(),
    actions: {
      positive: { onClick: () => tracking.trackSingleItem(actionEventName, { response: 'Good response' }) },
      negative: { onClick: () => tracking.trackSingleItem(actionEventName, { response: 'Bad response' }) },
      copy: { onClick: () => tracking.trackSingleItem(actionEventName, { response: 'Copy' }) },
      download: { onClick: () => tracking.trackSingleItem(actionEventName, { response: 'Download' }) },
      listen: { onClick: () => tracking.trackSingleItem(actionEventName, { response: 'Listen' }) }
    }
  }
];

const welcomePrompts = [
  {
    title: 'Set up account',
    message: 'Choose the necessary settings and preferences for your account.'
  },
  {
    title: 'Troubleshoot issue',
    message: 'Find documentation and instructions to resolve your issue.'
  }
];

const initialConversations = {
  Today: [{ id: '1', text: 'Hello, can you give me an example of what you can do?' }],
  'This month': [
    {
      id: '2',
      text: 'Enterprise Linux installation and setup'
    },
    { id: '3', text: 'Troubleshoot system crash' }
  ],
  March: [
    { id: '4', text: 'Ansible security and updates' },
    { id: '5', text: 'Red Hat certification' },
    { id: '6', text: 'Lightspeed user documentation' }
  ],
  February: [
    { id: '7', text: 'Crashing pod assistance' },
    { id: '8', text: 'OpenShift AI pipelines' },
    { id: '9', text: 'Updating subscription plan' },
    { id: '10', text: 'Red Hat licensing options' }
  ],
  January: [
    { id: '11', text: 'RHEL system performance' },
    { id: '12', text: 'Manage user accounts' }
  ]
};

const TAG_RESOURCES = [
  { name: 'auth-operator', type: 'Pod' },
  { name: 'api-server', type: 'Service' },
  { name: 'data-pipeline', type: 'Deployment' },
  { name: 'ingress-controller', type: 'Ingress' },
  { name: 'config-map', type: 'ConfigMap' }
];

const actionEvent2 = 'ActionEvent2';
export const ChatbotDemo: FunctionComponent = () => {
  const [chatbotVisible, setChatbotVisible] = useState<boolean>(true);
  const [displayMode, setDisplayMode] = useState<ChatbotDisplayMode>(ChatbotDisplayMode.default);
  const [messages, setMessages] = useState<MessageProps[]>(initialMessages);
  const [selectedModel, setSelectedModel] = useState('Granite 7B');
  const [isSendButtonDisabled, setIsSendButtonDisabled] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [conversations, setConversations] = useState<Conversation[] | { [key: string]: Conversation[] }>(
    initialConversations
  );
  const [announcement, setAnnouncement] = useState<string>();
  const scrollToBottomRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const chatbotRef = useRef<HTMLDivElement>(null);
  const historyRef = useRef<HTMLButtonElement>(null);
  const messageBarRef = useRef<HTMLDivElement>(null);

  // Tag menu state
  const [isTagMenuOpen, setIsTagMenuOpen] = useState(false);
  const [tagFilter, setTagFilter] = useState('');
  const [focusedTagIndex, setFocusedTagIndex] = useState<number | null>(null);

  const filteredResources = TAG_RESOURCES.filter((r) => r.name.toLowerCase().includes(tagFilter.toLowerCase()));

  // const getTagMenuAnnouncement = () => {
  //   if (!isTagMenuOpen) {
  //     return '';
  //   }
  //   if (focusedTagIndex !== null && filteredResources[focusedTagIndex]) {
  //     const r = filteredResources[focusedTagIndex];
  //     return `${r.name}, ${r.type}, ${focusedTagIndex + 1} of ${filteredResources.length}. Press Enter to select.`;
  //   }
  //   if (filteredResources.length > 0) {
  //     return `${filteredResources.length} suggestion${filteredResources.length === 1 ? '' : 's'} available. Use arrow keys to navigate.`;
  //   }
  //   return '';
  // };

  const closeTagMenu = () => {
    setIsTagMenuOpen(false);
    setTagFilter('');
    setFocusedTagIndex(null);
  };

  // Auto-scrolls to the latest message
  useEffect(() => {
    // don't scroll the first load - in this demo, we know we start with two messages
    if (messages.length > 2) {
      scrollToBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const onSelectModel = (_event: MouseEvent<Element, MouseEvent> | undefined, value: string | number | undefined) => {
    setSelectedModel(value as string);
    tracking.trackSingleItem('ModelSelected', { model: value });
  };

  const onSelectDisplayMode = (
    _event: MouseEvent<Element, MouseEvent> | undefined,
    value: string | number | undefined
  ) => {
    setDisplayMode(value as ChatbotDisplayMode);
  };

  // you will likely want to come up with your own unique id function; this is for demo purposes only
  const generateId = () => {
    const id = Date.now() + Math.random();
    return id.toString();
  };

  const handleSend = (message: string) => {
    setIsSendButtonDisabled(true);
    tracking.trackSingleItem('UserInputReceived', { text: message });
    const newMessages: MessageProps[] = [];
    // We can't use structuredClone since messages contains functions, but we can't mutate
    // items that are going into state or the UI won't update correctly
    messages.forEach((message) => newMessages.push(message));
    // It's important to set a timestamp prop since the Message components re-render.
    // The timestamps re-render with them.
    const date = new Date();
    newMessages.push({
      id: generateId(),
      role: 'user',
      content: message,
      name: 'User',
      avatar: userAvatar,
      timestamp: date.toLocaleString(),
      avatarProps: { isBordered: true }
    });
    newMessages.push({
      id: generateId(),
      role: 'bot',
      content: 'API response goes here',
      name: 'Bot',
      isLoading: true,
      timestamp: date.toLocaleString()
    });
    setMessages(newMessages);
    // make announcement to assistive devices that new messages have been added
    setAnnouncement(`Message from User: ${message}. Message from Bot is loading.`);

    // this is for demo purposes only; in a real situation, there would be an API response we would wait for
    setTimeout(() => {
      const loadedMessages: MessageProps[] = [];
      // We can't use structuredClone since messages contains functions, but we can't mutate
      // items that are going into state or the UI won't update correctly
      newMessages.forEach((message) => loadedMessages.push(message));
      loadedMessages.pop();
      loadedMessages.push({
        id: generateId(),
        role: 'bot',
        content: 'API response goes here',
        name: 'Bot',
        isLoading: false,
        timestamp: date.toLocaleString(),
        actions: {
          positive: { onClick: () => tracking.trackSingleItem(actionEvent2, { response: 'Good response' }) },
          negative: { onClick: () => tracking.trackSingleItem(actionEvent2, { response: 'Bad response' }) },
          copy: { onClick: () => tracking.trackSingleItem(actionEvent2, { response: 'Copy' }) },
          download: { onClick: () => tracking.trackSingleItem(actionEvent2, { response: 'Download' }) },
          listen: { onClick: () => tracking.trackSingleItem(actionEvent2, { response: 'Listen' }) }
        }
      });
      setMessages(loadedMessages);
      // make announcement to assistive devices that new message has loaded
      setAnnouncement(`Message from Bot: API response goes here`);
      tracking.trackSingleItem('BotResponded', { undefined });
      setIsSendButtonDisabled(false);
    }, 5000);
  };

  // --- Tag / mention system ---------------------------------------------------
  const handleMessageBarChange = (_event: React.FormEvent<HTMLDivElement> | null, _value: string) => {
    const el = messageBarRef.current;
    if (!el) {
      closeTagMenu();
      return;
    }

    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) {
      closeTagMenu();
      return;
    }

    const range = sel.getRangeAt(0);
    const preRange = range.cloneRange();
    preRange.selectNodeContents(el);
    preRange.setEnd(range.startContainer, range.startOffset);
    const textBeforeCursor = preRange.toString();

    const hashIndex = textBeforeCursor.lastIndexOf('#');
    if (hashIndex !== -1) {
      const afterHash = textBeforeCursor.substring(hashIndex + 1);
      if (!afterHash.includes(' ') && !afterHash.includes('\n')) {
        setTagFilter(afterHash);
        setIsTagMenuOpen(true);
        setFocusedTagIndex(0);
        return;
      }
    }
    closeTagMenu();
  };

  const insertTag = (resourceName: string) => {
    const el = messageBarRef.current;
    if (!el) {
      return;
    }

    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) {
      return;
    }

    const range = sel.getRangeAt(0);
    const preRange = range.cloneRange();
    preRange.selectNodeContents(el);
    preRange.setEnd(range.startContainer, range.startOffset);
    const textBefore = preRange.toString();
    const hashIndex = textBefore.lastIndexOf('#');

    if (hashIndex === -1) {
      return;
    }

    // Walk text nodes to find the one containing the #
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let charCount = 0;
    let startNode: Text | null = null;
    let startOffset = 0;

    while (walker.nextNode()) {
      const node = walker.currentNode as Text;
      if (charCount + node.length > hashIndex) {
        startNode = node;
        startOffset = hashIndex - charCount;
        break;
      }
      charCount += node.length;
    }

    if (!startNode) {
      return;
    }

    // Delete from # to cursor
    const deleteRange = document.createRange();
    deleteRange.setStart(startNode, startOffset);
    deleteRange.setEnd(range.startContainer, range.startOffset);
    deleteRange.deleteContents();

    // Create tag span
    const tagSpan = document.createElement('span');
    tagSpan.className = 'pf-chatbot__message-tag';
    tagSpan.setAttribute('data-tag', 'true');
    tagSpan.textContent = `#${resourceName}`;

    // Insert at current position
    const insertSel = window.getSelection();
    if (!insertSel || insertSel.rangeCount === 0) {
      return;
    }
    const insertRange = insertSel.getRangeAt(0);
    insertRange.insertNode(tagSpan);

    // Add a space after the tag
    const space = document.createTextNode(' ');
    tagSpan.after(space);

    // Move cursor after the space
    const newRange = document.createRange();
    newRange.setStartAfter(space);
    newRange.collapse(true);
    sel.removeAllRanges();
    sel.addRange(newRange);

    closeTagMenu();

    // Notify MessageBar of content change
    el.dispatchEvent(new Event('input', { bubbles: true }));
  };

  const handleTagKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!isTagMenuOpen || filteredResources.length === 0) {
      return;
    }

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (focusedTagIndex === null || focusedTagIndex === filteredResources.length - 1) {
          setFocusedTagIndex(0);
        } else {
          setFocusedTagIndex(focusedTagIndex + 1);
        }
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (focusedTagIndex === null || focusedTagIndex === 0) {
          setFocusedTagIndex(filteredResources.length - 1);
        } else {
          setFocusedTagIndex(focusedTagIndex - 1);
        }
        break;
      case 'Enter':
        if (focusedTagIndex !== null) {
          event.preventDefault();
          insertTag(filteredResources[focusedTagIndex].name);
        }
        break;
      case 'Escape':
        event.preventDefault();
        closeTagMenu();
        break;
    }
  };

  const handleTagSelect = (
    _event: React.MouseEvent<Element, MouseEvent> | undefined,
    value: string | number | undefined
  ) => {
    if (value) {
      insertTag(String(value));
    }
  };
  // --- end tag system --------------------------------------------------------

  const findMatchingItems = (targetValue: string) => {
    let filteredConversations = Object.entries(initialConversations).reduce((acc, [key, items]) => {
      const filteredItems = items.filter((item) => item.text.toLowerCase().includes(targetValue.toLowerCase()));
      if (filteredItems.length > 0) {
        acc[key] = filteredItems;
      }
      return acc;
    }, {});

    // append message if no items are found
    if (Object.keys(filteredConversations).length === 0) {
      filteredConversations = [{ id: '13', noIcon: true, text: 'No results found' }];
    }
    return filteredConversations;
  };

  const horizontalLogo = (
    <Bullseye>
      <Brand className="show-light" src={PFHorizontalLogoColor} alt="PatternFly" />
      <Brand className="show-dark" src={PFHorizontalLogoReverse} alt="PatternFly" />
    </Bullseye>
  );

  const iconLogo = (
    <>
      <Brand className="show-light" src={PFIconLogoColor} alt="PatternFly" />
      <Brand className="show-dark" src={PFIconLogoReverse} alt="PatternFly" />
    </>
  );

  const handleSkipToContent = (e) => {
    e.preventDefault();
    /* eslint-disable indent */
    switch (displayMode) {
      case ChatbotDisplayMode.default:
        if (!chatbotVisible && toggleRef.current) {
          toggleRef.current.focus();
        }
        if (chatbotVisible && chatbotRef.current) {
          chatbotRef.current.focus();
        }
        break;

      case ChatbotDisplayMode.docked:
        if (chatbotRef.current) {
          chatbotRef.current.focus();
        }
        break;
      default:
        if (historyRef.current) {
          historyRef.current.focus();
        }
        break;
    }
    /* eslint-enable indent */
  };

  return (
    <>
      <SkipToContent onClick={handleSkipToContent} href="#">
        Skip to chatbot
      </SkipToContent>
      <ChatbotToggle
        tooltipLabel="Chatbot"
        isChatbotVisible={chatbotVisible}
        onToggleChatbot={function () {
          setChatbotVisible(!chatbotVisible);
          tracking.trackSingleItem('Chatbot Visible', { isVisible: !chatbotVisible }); // TODO correct?
        }}
        id="chatbot-toggle"
        ref={toggleRef}
      />
      <Chatbot isVisible={chatbotVisible} displayMode={displayMode} ref={chatbotRef}>
        <ChatbotConversationHistoryNav
          displayMode={displayMode}
          onDrawerToggle={() => {
            setIsDrawerOpen(!isDrawerOpen);
            setConversations(initialConversations);
          }}
          isDrawerOpen={isDrawerOpen}
          setIsDrawerOpen={setIsDrawerOpen}
          activeItemId="1"
          // eslint-disable-next-line no-console
          onSelectActiveItem={(e, selectedItem) => console.log(`Selected history item with id ${selectedItem}`)}
          conversations={conversations}
          onNewChat={() => {
            setIsDrawerOpen(!isDrawerOpen);
            setMessages([]);
            setConversations(initialConversations);
          }}
          handleTextInputChange={(value: string) => {
            if (value === '') {
              setConversations(initialConversations);
            }
            // this is where you would perform search on the items in the drawer
            // and update the state
            const newConversations: { [key: string]: Conversation[] } = findMatchingItems(value);
            setConversations(newConversations);
          }}
          drawerContent={
            <>
              <ChatbotHeader>
                <ChatbotHeaderMain>
                  <ChatbotHeaderMenu
                    ref={historyRef}
                    aria-expanded={isDrawerOpen}
                    onMenuToggle={() => setIsDrawerOpen(!isDrawerOpen)}
                  />
                  <ChatbotHeaderTitle
                    displayMode={displayMode}
                    showOnFullScreen={horizontalLogo}
                    showOnDefault={iconLogo}
                  ></ChatbotHeaderTitle>
                </ChatbotHeaderMain>
                <ChatbotHeaderActions>
                  <ChatbotHeaderSelectorDropdown value={selectedModel} onSelect={onSelectModel}>
                    <DropdownList>
                      <DropdownItem value="Granite 7B" key="granite">
                        Granite 7B
                      </DropdownItem>
                      <DropdownItem value="Llama 3.0" key="llama">
                        Llama 3.0
                      </DropdownItem>
                      <DropdownItem value="Mistral 3B" key="mistral">
                        Mistral 3B
                      </DropdownItem>
                    </DropdownList>
                  </ChatbotHeaderSelectorDropdown>
                  <ChatbotHeaderOptionsDropdown onSelect={onSelectDisplayMode}>
                    <DropdownGroup label="Display mode">
                      <DropdownList>
                        <DropdownItem
                          value={ChatbotDisplayMode.default}
                          key="switchDisplayOverlay"
                          icon={<RhUiRestoreWindowIcon aria-hidden />}
                          isSelected={displayMode === ChatbotDisplayMode.default}
                        >
                          <span>Overlay</span>
                        </DropdownItem>
                        <DropdownItem
                          value={ChatbotDisplayMode.docked}
                          key="switchDisplayDock"
                          icon={<RhUiOpenDrawerRightIcon aria-hidden />}
                          isSelected={displayMode === ChatbotDisplayMode.docked}
                        >
                          <span>Dock to window</span>
                        </DropdownItem>
                        <DropdownItem
                          value={ChatbotDisplayMode.fullscreen}
                          key="switchDisplayFullscreen"
                          icon={<RhUiExpandIcon aria-hidden />}
                          isSelected={displayMode === ChatbotDisplayMode.fullscreen}
                        >
                          <span>Fullscreen</span>
                        </DropdownItem>
                      </DropdownList>
                    </DropdownGroup>
                  </ChatbotHeaderOptionsDropdown>
                </ChatbotHeaderActions>
              </ChatbotHeader>
              <ChatbotContent>
                {/* Update the announcement prop on MessageBox whenever a new message is sent
                 so that users of assistive devices receive sufficient context  */}
                <MessageBox announcement={announcement} aria-hidden={isTagMenuOpen || undefined}>
                  <ChatbotWelcomePrompt
                    title="Hi, ChatBot User!"
                    description="How can I help you today?"
                    prompts={welcomePrompts}
                  />
                  {/* This code block enables scrolling to the top of the last message.
                  You can instead choose to move the div with scrollToBottomRef on it below
                  the map of messages, so that users are forced to scroll to the bottom.
                  If you are using streaming, you will want to take a different approach;
                  see: https://github.com/patternfly/chatbot/issues/201#issuecomment-2400725173 */}
                  {messages.map((message, index) => {
                    if (index === messages.length - 1) {
                      return (
                        <>
                          <div ref={scrollToBottomRef}></div>
                          <Message key={message.id} {...message} />
                        </>
                      );
                    }
                    return <Message key={message.id} {...message} />;
                  })}
                </MessageBox>
              </ChatbotContent>
              <ChatbotFooter>
                <Select
                  variant="typeahead"
                  role="listbox"
                  isOpen={isTagMenuOpen && filteredResources.length > 0}
                  onSelect={handleTagSelect}
                  onOpenChange={(isOpen) => {
                    !isOpen && closeTagMenu();
                  }}
                  shouldFocusFirstItemOnOpen={false}
                  toggle={(selectToggleRef) => (
                    <div ref={selectToggleRef}>
                      <MessageBar
                        ref={messageBarRef}
                        allowInlineElements
                        onChange={handleMessageBarChange}
                        onKeyDown={handleTagKeyDown}
                        aria-activedescendant={
                          focusedTagIndex !== null && filteredResources[focusedTagIndex]
                            ? `tag-option-${focusedTagIndex}`
                            : undefined
                        }
                        aria-expanded={isTagMenuOpen && filteredResources.length > 0}
                        aria-controls="tag-select-listbox"
                        aria-owns={isTagMenuOpen && filteredResources.length > 0 ? 'tag-select-listbox' : undefined}
                        aria-haspopup="listbox"
                        role="combobox"
                        onSendMessage={handleSend}
                        hasMicrophoneButton
                        isSendButtonDisabled={isSendButtonDisabled}
                      />
                    </div>
                  )}
                  popperProps={{ direction: 'up' }}
                >
                  <SelectList id="tag-select-listbox">
                    {filteredResources.map((resource, index) => (
                      <SelectOption
                        key={resource.name}
                        value={resource.name}
                        id={`tag-option-${index}`}
                        className={focusedTagIndex === index ? 'pf-m-focus' : undefined}
                        // isSelected={focusedTagIndex === index}
                      >
                        {resource.name}{' '}
                        <span style={{ opacity: 0.6, marginLeft: '4px', fontSize: '0.85em' }}>{resource.type}</span>
                      </SelectOption>
                    ))}
                  </SelectList>
                </Select>
                {/* <div className="pf-v6-screen-reader" aria-live="polite" aria-atomic="true">
                  {getTagMenuAnnouncement()}
                </div> */}
                <ChatbotFootnote {...footnoteProps} />
              </ChatbotFooter>
            </>
          }
        ></ChatbotConversationHistoryNav>
      </Chatbot>
    </>
  );
};
