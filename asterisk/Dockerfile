FROM alpine:3.20

RUN apk add --no-cache asterisk gettext

COPY asterisk/pjsip.conf.template /etc/asterisk/pjsip.conf.template
COPY asterisk/extensions.conf /etc/asterisk/extensions.conf
COPY asterisk/rtp.conf /etc/asterisk/rtp.conf
COPY asterisk/modules.conf /etc/asterisk/modules.conf
COPY asterisk/logger.conf /etc/asterisk/logger.conf

EXPOSE 5060/udp
EXPOSE 10000-10099/udp

CMD ["/bin/sh", "-c", "envsubst '${HOST_IP} ${LOCAL_NET} ${SIP_EXT_1001_PASS} ${SIP_EXT_2001_PASS}' < /etc/asterisk/pjsip.conf.template > /etc/asterisk/pjsip.conf && exec asterisk -f -vvv"]